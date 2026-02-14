import { useState } from 'react'
import Head from 'next/head'
import { FaTwitter, FaHome, FaUser } from 'react-icons/fa'
import { useWeb3 } from '../context/Web3Context'
import Feed from '../components/Feed'
import Profile from '../components/Profile'

export default function Home() {
  const [activeTab, setActiveTab] = useState('feed')
  const { account, connectWallet, loading } = useWeb3()

  const formatAddress = (addr) => {
    return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : ''
  }

  return (
    <>
      <Head>
        <title>Web3Twitter - Decentralized Social</title>
        <meta name="description" content="Decentralized Twitter on Ethereum" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        {/* Animated Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow animation-delay-2000"></div>
        </div>

        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-xl border-b border-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div 
                onClick={() => setActiveTab('feed')}
                className="flex items-center space-x-2 cursor-pointer group"
              >
                <FaTwitter className="text-3xl text-gray-400 group-hover:text-gray-300 transition-colors" />
                <span className="text-xl font-bold text-gray-300 group-hover:text-gray-200 transition-colors">
                  Web3Twitter
                </span>
              </div>

              <div className="flex items-center space-x-4">
                {account && (
                  <div className="hidden md:flex items-center space-x-2">
                    <button
                      onClick={() => setActiveTab('feed')}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        activeTab === 'feed' 
                          ? 'bg-gray-800 text-gray-200 border border-gray-700' 
                          : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <FaHome />
                        <span>Home</span>
                      </div>
                    </button>
                    <button
                      onClick={() => setActiveTab('profile')}
                      className={`px-4 py-2 rounded-xl transition-all ${
                        activeTab === 'profile' 
                          ? 'bg-gray-800 text-gray-200 border border-gray-700' 
                          : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <FaUser />
                        <span>Profile</span>
                      </div>
                    </button>
                  </div>
                )}

                {!account ? (
                  <button
                    onClick={connectWallet}
                    disabled={loading}
                    className="btn-primary"
                  >
                    {loading ? 'Connecting...' : 'Connect Wallet'}
                  </button>
                ) : (
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-400 bg-gray-800/50 px-4 py-2 rounded-xl border border-gray-700">
                      {formatAddress(account)}
                    </span>
                    <button
                      onClick={() => {
                        setAccount(null)
                        setContract(null)
                        setTweets([])
                        toast.success('Disconnected')
                      }}
                      className="text-gray-500 hover:text-gray-400 font-medium transition-colors"
                    >
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            {!account ? (
              <div className="glass-card p-12 text-center">
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full flex items-center justify-center mx-auto border border-gray-700">
                    <FaTwitter className="text-5xl text-gray-400" />
                  </div>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-200 mb-4">
                  Welcome to Web3Twitter
                </h1>
                
                <p className="text-gray-500 text-lg mb-8 max-w-lg mx-auto">
                  Decentralized social network built on Ethereum
                </p>
                
                <button
                  onClick={connectWallet}
                  className="btn-primary px-8 py-3 text-lg"
                >
                  Connect Wallet
                </button>
              </div>
            ) : (
              <>
                {activeTab === 'feed' && <Feed />}
                {activeTab === 'profile' && <Profile />}
              </>
            )}
          </div>
        </main>
      </div>
    </>
  )
}