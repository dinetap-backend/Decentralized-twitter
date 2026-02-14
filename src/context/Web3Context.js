import React, { createContext, useContext, useState, useEffect } from 'react'
import { ethers } from 'ethers'
import toast from 'react-hot-toast'
import TwitterABI from '../utils/TwitterABI.json'

const Web3Context = createContext(null)

// Sepolia network configuration
const SEPOLIA_NETWORK = {
  chainId: '0xaa36a7', // 11155111 in hex
  chainName: 'Ethereum Sepolia',
  nativeCurrency: {
    name: 'Sepolia Ethereum',
    symbol: 'SepoliaETH',
    decimals: 18
  },
  rpcUrls: ['https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161'],
  blockExplorerUrls: ['https://sepolia.etherscan.io']
}

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState(null)
  const [contract, setContract] = useState(null)
  const [loading, setLoading] = useState(false)
  const [tweets, setTweets] = useState([])
  const [loadingTweets, setLoadingTweets] = useState(false)
  const [initialized, setInitialized] = useState(false)

  const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
  const TARGET_NETWORK = process.env.NEXT_PUBLIC_NETWORK_ID || '11155111'

  // Check wallet connection on mount
  useEffect(() => {
    checkWalletConnection()
    
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', () => window.location.reload())
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
        window.ethereum.removeListener('chainChanged', () => window.location.reload())
      }
    }
  }, [])

  // Initialize contract when account changes
  useEffect(() => {
    if (account && CONTRACT_ADDRESS) {
      initializeContract()
    }
  }, [account])

  const handleAccountsChanged = (accounts) => {
    if (accounts.length > 0) {
      setAccount(accounts[0])
      toast.success('Account changed')
    } else {
      setAccount(null)
      setContract(null)
      setTweets([])
    }
  }

  const checkWalletConnection = async () => {
    try {
      if (!window.ethereum) {
        setInitialized(true)
        return
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum)
      const accounts = await provider.listAccounts()
      
      if (accounts.length > 0) {
        setAccount(accounts[0])
      }
      setInitialized(true)
    } catch (error) {
      console.error('Error checking wallet:', error)
      setInitialized(true)
    }
  }

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        toast.error('Please install MetaMask!')
        window.open('https://metamask.io/download/', '_blank')
        return
      }

      setLoading(true)
      const provider = new ethers.providers.Web3Provider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const signer = provider.getSigner()
      const address = await signer.getAddress()
      
      setAccount(address)
      toast.success('Wallet connected!')
    } catch (error) {
      console.error('Error connecting wallet:', error)
      if (error.code === 4001) {
        toast.error('Connection rejected')
      } else {
        toast.error('Failed to connect wallet')
      }
    } finally {
      setLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
    setContract(null)
    setTweets([])
    toast.success('Wallet disconnected')
  }

  const initializeContract = async () => {
    try {
      if (!window.ethereum) throw new Error('MetaMask not installed')
      if (!CONTRACT_ADDRESS) throw new Error('Contract address not set')

      const provider = new ethers.providers.Web3Provider(window.ethereum)
      const network = await provider.getNetwork()
      
      // 🔥 FIX: Automatic network switching to Sepolia
      if (network.chainId !== parseInt(TARGET_NETWORK)) {
        console.log('❌ Wrong network. Current:', network.chainId, 'Target:', TARGET_NETWORK)
        
        toast.loading('Switching to Sepolia network...', { id: 'network-switch' })
        
        try {
          // Try to switch to Sepolia
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: SEPOLIA_NETWORK.chainId }]
          })
          
          toast.success('✅ Switched to Sepolia!', { id: 'network-switch' })
          setTimeout(() => window.location.reload(), 1000)
          return
        } catch (switchError) {
          // Network not added to MetaMask
          if (switchError.code === 4902) {
            try {
              toast.loading('Adding Sepolia network...', { id: 'network-add' })
              
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [SEPOLIA_NETWORK]
              })
              
              toast.success('✅ Sepolia network added! Switching...', { id: 'network-add' })
              setTimeout(() => window.location.reload(), 1500)
              return
            } catch (addError) {
              console.error('Error adding network:', addError)
              toast.error('❌ Failed to add Sepolia. Please add it manually.', { id: 'network-add' })
            }
          } else if (switchError.code === 4001) {
            toast.error('⚠️ Please switch to Sepolia network manually', { id: 'network-switch' })
          } else {
            console.error('Error switching network:', switchError)
            toast.error('❌ Failed to switch network', { id: 'network-switch' })
          }
        }
        return
      }

      // ✅ Connected to Sepolia - proceed with contract
      console.log('✅ Connected to Sepolia network')
      toast.success('✅ Connected to Sepolia', { id: 'network-check' })
      
      const signer = provider.getSigner()
      const twitterContract = new ethers.Contract(CONTRACT_ADDRESS, TwitterABI, signer)
      
      // Test contract connection
      await twitterContract.nextTweetId()
      console.log('✅ Contract test successful')
      
      setContract(twitterContract)
      toast.success('✅ Contract connected!')
      loadTweets(twitterContract)
      
    } catch (error) {
      console.error('❌ Error initializing contract:', error)
      
      if (error.message.includes('MetaMask')) {
        toast.error('Please install MetaMask')
      } else if (error.message.includes('address')) {
        toast.error('Invalid contract address. Check .env.local')
      } else if (error.code === 'CALL_EXCEPTION') {
        toast.error('Contract call failed. Wrong network or address?')
      } else {
        toast.error(error.message || 'Failed to initialize contract')
      }
    }
  }

  const loadTweets = async (contractInstance) => {
    try {
      setLoadingTweets(true)
      const contractToUse = contractInstance || contract
      if (!contractToUse) return

      const nextTweetId = await contractToUse.nextTweetId()
      const tweetCount = nextTweetId.toNumber()
      
      if (tweetCount === 0) {
        setTweets([])
        return
      }

      const tweetPromises = []
      for (let i = 0; i < tweetCount; i++) {
        tweetPromises.push(contractToUse.Tweets(i))
      }
      
      const loadedTweets = await Promise.all(tweetPromises)
      
      const formattedTweets = await Promise.all(loadedTweets.map(async (tweet) => {
        const hasLiked = account ? await contractToUse.hasLiked(tweet.id, account) : false
        return {
          id: tweet.id.toNumber(),
          author: tweet.author,
          content: tweet.ipfs,
          timestamp: tweet.timestamp.toNumber(),
          likeCount: tweet.likecount.toNumber(),
          hasLiked
        }
      }))
      
      setTweets(formattedTweets.reverse())
    } catch (error) {
      console.error('Error loading tweets:', error)
    } finally {
      setLoadingTweets(false)
    }
  }

  const createTweet = async (content) => {
  try {
    if (!contract) {
      toast.error('Contract not initialized')
      return false
    }

    if (!content.trim()) {
      toast.error('Tweet cannot be empty')
      return false
    }

    setLoading(true)
    
    const POST_FEE = ethers.utils.parseEther('0.001')
    const provider = new ethers.providers.Web3Provider(window.ethereum)
    const balance = await provider.getBalance(account)
    
    console.log('Balance:', ethers.utils.formatEther(balance), 'ETH')
    console.log('Post fee:', ethers.utils.formatEther(POST_FEE), 'ETH')
    
    if (balance.lt(POST_FEE)) {
      toast.error('Insufficient balance. Need 0.001 SepoliaETH')
      return false
    }

    const toastId = toast.loading('Creating tweet...')
    
    try {
      // Estimate gas first
      const gasEstimate = await contract.estimateGas.createTweet(content, {
        value: POST_FEE
      })
      
      console.log('Gas estimate:', gasEstimate.toString())
      
      // Add 20% buffer
      const gasLimit = gasEstimate.mul(120).div(100)
      
      const tx = await contract.createTweet(content, { 
        value: POST_FEE,
        gasLimit: gasLimit
      })
      
      console.log('Transaction sent:', tx.hash)
      
      const receipt = await tx.wait()
      console.log('Transaction confirmed:', receipt.transactionHash)
      
      toast.success('Tweet created!', { id: toastId })
      
      await loadTweets()
      return true
      
    } catch (error) {
      console.error('Transaction error:', error)
      
      // Handle specific error messages
      if (error.message.includes('Empty Hash')) {
        toast.error('Contract has Empty Hash bug - please redeploy with fixed contract!', { 
          id: toastId,
          duration: 8000 
        })
      } else if (error.message.includes('Fee required')) {
        toast.error('You must send exactly 0.001 ETH', { id: toastId })
      } else if (error.message.includes('insufficient funds')) {
        toast.error('Insufficient ETH for gas', { id: toastId })
      } else if (error.message.includes('gas required exceeds')) {
        toast.error('Transaction too complex. Try shorter tweet.', { id: toastId })
      } else {
        toast.error(error?.reason || 'Transaction failed', { id: toastId })
      }
      return false
    }
  } catch (error) {
    console.error('Error creating tweet:', error)
    toast.error('Failed to create tweet')
    return false
  } finally {
    setLoading(false)
  }
}

  const likeTweet = async (tweetId) => {
    try {
      if (!contract) {
        toast.error('Contract not initialized')
        return false
      }

      const toastId = toast.loading('Liking tweet...')
      const tx = await contract.likeTweet(tweetId, {
        gasLimit: 100000
      })
      await tx.wait()
      
      toast.success('Tweet liked!', { id: toastId })
      await loadTweets()
      return true
      
    } catch (error) {
      console.error('Error liking tweet:', error)
      if (error.message.includes('Already Liked')) {
        toast.error('Already liked')
      } else {
        toast.error('Failed to like tweet')
      }
      return false
    }
  }

  const followUser = async (userAddress) => {
    try {
      if (!contract) {
        toast.error('Contract not initialized')
        return false
      }

      if (userAddress.toLowerCase() === account.toLowerCase()) {
        toast.error('Cannot follow yourself')
        return false
      }

      const toastId = toast.loading('Following user...')
      const tx = await contract.follow(userAddress, {
        gasLimit: 100000
      })
      await tx.wait()
      
      toast.success('User followed!', { id: toastId })
      return true
      
    } catch (error) {
      console.error('Error following user:', error)
      if (error.message.includes('Already following')) {
        toast.error('Already following')
      } else {
        toast.error('Failed to follow user')
      }
      return false
    }
  }

  const unfollowUser = async (userAddress) => {
    try {
      if (!contract) {
        toast.error('Contract not initialized')
        return false
      }

      const toastId = toast.loading('Unfollowing user...')
      const tx = await contract.unfollow(userAddress, {
        gasLimit: 100000
      })
      await tx.wait()
      
      toast.success('User unfollowed!', { id: toastId })
      return true
      
    } catch (error) {
      console.error('Error unfollowing user:', error)
      if (error.message.includes('Not following')) {
        toast.error('Not following this user')
      } else {
        toast.error('Failed to unfollow user')
      }
      return false
    }
  }

  const checkIsFollowing = async (userAddress) => {
    try {
      if (!contract || !account) return false
      return await contract.isFollowing(account, userAddress)
    } catch (error) {
      console.error('Error checking follow status:', error)
      return false
    }
  }

  return (
    <Web3Context.Provider value={{
      account,
      contract,
      loading,
      loadingTweets,
      tweets,
      initialized,
      connectWallet,
      disconnectWallet,
      createTweet,
      likeTweet,
      followUser,
      unfollowUser,
      checkIsFollowing,
      loadTweets
    }}>
      {children}
    </Web3Context.Provider>
  )
}

export const useWeb3 = () => {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider')
  }
  return context
}