import React from 'react'
import { FaHeart, FaRegHeart, FaUserCircle } from 'react-icons/fa'
import { useWeb3 } from '../context/Web3Context'
import FollowButton from './FollowButton'
import moment from 'moment'
import toast from 'react-hot-toast'

const TweetCard = ({ tweet, showFollowButton = true }) => {
  const { account, likeTweet } = useWeb3()
  
  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const handleLike = async () => {
    if (!account) {
      toast.error('Connect wallet to like')
      return
    }
    await likeTweet(tweet.id)
  }

  const isOwnTweet = account?.toLowerCase() === tweet.author.toLowerCase()

  return (
    <div className="tweet-card">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <FaUserCircle className="text-5xl text-gray-600" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-gray-200">
                {formatAddress(tweet.author)}
              </span>
              <span className="text-sm text-gray-500">
                · {moment(tweet.timestamp * 1000).fromNow()}
              </span>
            </div>
            {showFollowButton && !isOwnTweet && (
              <FollowButton userAddress={tweet.author} />
            )}
          </div>
          
          <p className="text-gray-300 mb-3 whitespace-pre-wrap">
            {tweet.content}
          </p>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors group"
            >
              {tweet.hasLiked ? (
                <FaHeart className="text-xl text-red-500" />
              ) : (
                <FaRegHeart className="text-xl group-hover:scale-110 transition-transform" />
              )}
              <span className={tweet.likeCount > 0 ? 'text-red-500' : 'text-gray-500'}>
                {tweet.likeCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TweetCard