import React, { useEffect, useState } from 'react'
import { useWeb3 } from '../context/Web3Context'
import TweetCard from './TweetCard'
import FollowButton from './FollowButton'
import { FaUser, FaTwitter } from 'react-icons/fa'

const Profile = () => {
  const { account, tweets, contract } = useWeb3()
  const [userTweets, setUserTweets] = useState([])
  const [stats, setStats] = useState({ followers: 0, following: 0 })

  useEffect(() => {
    if (account && tweets.length > 0) {
      const filtered = tweets.filter(tweet => 
        tweet.author.toLowerCase() === account.toLowerCase()
      )
      setUserTweets(filtered)
    }
  }, [account, tweets])

  useEffect(() => {
    const loadStats = async () => {
      if (contract && account) {
        try {
          const followers = await contract.followersCount(account)
          const following = await contract.followingCount(account)
          setStats({
            followers: followers.toNumber(),
            following: following.toNumber()
          })
        } catch (error) {
          console.error('Error loading stats:', error)
        }
      }
    }
    loadStats()
  }, [contract, account])

  const formatAddress = (addr) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (!account) {
    return (
      <div className="glass-card p-12 text-center">
        <FaUser className="text-6xl text-gray-600 mx-auto mb-4" />
        <p className="text-gray-500">Connect wallet to view profile</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="glass-card overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="px-8 pb-8 -mt-12">
          <div className="flex justify-between items-end mb-4">
            <div className="avatar-large border-4 border-gray-900">
              {account.slice(2, 4).toUpperCase()}
            </div>
            <FollowButton userAddress={account} />
          </div>
          
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-200">
                {formatAddress(account)}
              </h2>
              <p className="text-gray-500">Web3 User</p>
            </div>
            
            <div className="flex space-x-6">
              <div>
                <span className="font-bold text-gray-200">{stats.following}</span>
                <span className="text-gray-500 ml-1">Following</span>
              </div>
              <div>
                <span className="font-bold text-gray-200">{stats.followers}</span>
                <span className="text-gray-500 ml-1">Followers</span>
              </div>
              <div>
                <span className="font-bold text-gray-200">{userTweets.length}</span>
                <span className="text-gray-500 ml-1">Tweets</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-300 px-2">Your Tweets</h3>
        {userTweets.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <FaTwitter className="text-4xl text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">No tweets yet</p>
          </div>
        ) : (
          userTweets.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} showFollowButton={false} />
          ))
        )}
      </div>
    </div>
  )
}

export default Profile