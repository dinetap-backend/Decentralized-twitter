import React, { useState } from 'react';
import { FaTwitter, FaUser, FaHome, FaHashtag, FaBell, FaEnvelope } from 'react-icons/fa';
import { useWeb3 } from '../context/Web3Context';

const Navbar = ({ setActiveTab, activeTab }) => {
  const { account, connectWallet, disconnectWallet, loading } = useWeb3();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-blue-100/50 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('feed')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative">
              <FaTwitter className="text-4xl text-blue-500 group-hover:text-blue-600 transition-all duration-300 group-hover:scale-110" />
              <div className="absolute -inset-1 bg-blue-500/20 rounded-full blur-lg group-hover:bg-blue-500/30 transition-all duration-300"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Web3Twitter
            </span>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === 'feed' 
                  ? 'bg-blue-500/10 text-blue-600 font-medium' 
                  : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/50'
              }`}
            >
              <FaHome className="text-xl" />
              <span>Home</span>
            </button>
            
            {account && (
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  activeTab === 'profile' 
                    ? 'bg-blue-500/10 text-blue-600 font-medium' 
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/50'
                }`}
              >
                <FaUser className="text-xl" />
                <span>Profile</span>
              </button>
            )}
          </div>

          {/* Wallet Section */}
          <div className="flex items-center space-x-4">
            {!account ? (
              <button
                onClick={connectWallet}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-2.5 px-6 rounded-xl transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/30 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Connecting...</span>
                  </>
                ) : (
                  <span>Connect Wallet</span>
                )}
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                {/* Network Badge */}
                <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-xl">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-blue-700 font-medium">Ethereum</span>
                </div>
                
                {/* Profile Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-3 px-3 py-2 bg-white border border-blue-100 rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-soft"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {account.slice(2, 4).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {formatAddress(account)}
                    </span>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {isProfileMenuOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40"
                        onClick={() => setIsProfileMenuOpen(false)}
                      ></div>
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-blue-100 shadow-hard py-2 z-50">
                        <button
                          onClick={() => {
                            setActiveTab('profile');
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-slate-700 hover:bg-blue-50 transition-colors flex items-center space-x-2"
                        >
                          <FaUser className="text-blue-500" />
                          <span>My Profile</span>
                        </button>
                        <button
                          onClick={() => {
                            disconnectWallet();
                            setIsProfileMenuOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2"
                        >
                          <span>Disconnect</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;