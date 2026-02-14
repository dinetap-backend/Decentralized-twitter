import React, { useEffect } from 'react'
import { useWeb3 } from '../context/Web3Context'
import CreateTweet from './CreateTweet'
import TweetCard from './TweetCard'
import { FaTwitter } from 'react-icons/fa'
import TestContract from './TestContract'

const Feed = () => {
  const { account, tweets, loadingTweets, loadTweets } = useWeb3()

  useEffect(() => {
    if (account) {
      loadTweets()
    }
  }, [account])

  if (!account) {
    return (
      <div className="glass-card p-12 text-center">
        <FaTwitter className="text-6xl text-gray-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-300 mb-2">
          Connect Your Wallet
        </h3>
        <p className="text-gray-500">
          Connect wallet to view and create tweets
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <CreateTweet onTweetCreated={loadTweets} />
      <TestContract />
      
      {loadingTweets ? (
        <div className="glass-card p-12 text-center">
          <div className="spinner mx-auto"></div>
          <p className="text-gray-500 mt-4">Loading tweets...</p>
        </div>
      ) : tweets.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <FaTwitter className="text-4xl text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-300 mb-2">
            No Tweets Yet
          </h3>
          <p className="text-gray-500">
            Be the first to tweet!
          </p>
        </div>
      ) : (
        tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))
      )}
    </div>
  )
}

export default Feed