import React, { useState, useEffect } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { FaUserPlus, FaUserCheck } from 'react-icons/fa'
import toast from 'react-hot-toast'

const FollowButton = ({ userAddress }) => {
  const { account, followUser, unfollowUser, checkIsFollowing } = useWeb3()
  const [isFollowing, setIsFollowing] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const checkStatus = async () => {
      if (account && userAddress && account !== userAddress) {
        const status = await checkIsFollowing(userAddress)
        setIsFollowing(status)
      }
    }
    checkStatus()
  }, [account, userAddress, checkIsFollowing])

  const handleFollow = async () => {
    if (!account) {
      toast.error('Connect wallet first')
      return
    }

    setLoading(true)
    let success
    
    if (isFollowing) {
      success = await unfollowUser(userAddress)
      if (success) setIsFollowing(false)
    } else {
      success = await followUser(userAddress)
      if (success) setIsFollowing(true)
    }
    
    setLoading(false)
  }

  if (!account || account.toLowerCase() === userAddress?.toLowerCase()) {
    return null
  }

  return (
    <button
      onClick={handleFollow}
      disabled={loading}
      className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
        isFollowing 
          ? 'bg-gray-800 text-gray-400 border border-gray-700 hover:bg-red-900/20 hover:text-red-400 hover:border-red-800' 
          : 'bg-gray-700 text-gray-200 hover:bg-gray-600 border border-gray-600'
      }`}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-gray-600 border-t-gray-400 rounded-full animate-spin"></div>
      ) : isFollowing ? (
        <>
          <FaUserCheck className="text-sm" />
          <span>Following</span>
        </>
      ) : (
        <>
          <FaUserPlus className="text-sm" />
          <span>Follow</span>
        </>
      )}
    </button>
  )
}

export default FollowButton