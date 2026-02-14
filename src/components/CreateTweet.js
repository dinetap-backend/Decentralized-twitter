import React, { useState } from 'react'
import { FaImage, FaTimes } from 'react-icons/fa'
import { useWeb3 } from '../context/Web3Context'
import toast from 'react-hot-toast'

const CreateTweet = ({ onTweetCreated }) => {
  const { createTweet, loading, account } = useWeb3()
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB')
        return
      }
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImage(null)
    setImagePreview(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!account) {
      toast.error('Please connect your wallet')
      return
    }

    if (!content.trim()) {
      toast.error('Tweet cannot be empty')
      return
    }

    const success = await createTweet(content)
    
    if (success) {
      setContent('')
      removeImage()
      if (onTweetCreated) onTweetCreated()
    }
  }

  if (!account) {
    return (
      <div className="glass-card p-6 text-center">
        <p className="text-gray-400">Connect wallet to tweet</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start space-x-4">
          <div className="avatar">
            <span>{account?.slice(2, 4).toUpperCase()}</span>
          </div>
          
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's happening in Web3?"
              className="input-field min-h-[100px] resize-none"
              maxLength={280}
            />
            
            {imagePreview && (
              <div className="relative mt-3 inline-block">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="max-h-64 rounded-xl border border-gray-800"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-gray-900 text-gray-400 p-1.5 rounded-full hover:bg-red-900/50 hover:text-red-400 transition-colors border border-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
            )}
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4">
                <label className="cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="flex items-center space-x-2 text-gray-400 group-hover:text-gray-300 transition-colors">
                    <FaImage className="text-xl" />
                    <span className="text-sm font-medium">Media</span>
                  </div>
                </label>
                
                <span className="badge badge-gray">
                  Fee: 0.001 ETH
                </span>
              </div>
              
              <button
                type="submit"
                disabled={loading || !content.trim()}
                className="btn-primary"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-gray-600 border-t-gray-300 rounded-full animate-spin"></div>
                    <span>Posting...</span>
                  </div>
                ) : (
                  'Tweet'
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreateTweet