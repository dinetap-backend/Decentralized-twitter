import { ethers } from 'ethers';

export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatBalance = (balance) => {
  if (!balance) return '0';
  return parseFloat(ethers.utils.formatEther(balance)).toFixed(4);
};

export const validateTweet = (content, fee) => {
  if (!content.trim()) {
    throw new Error('Tweet content cannot be empty');
  }
  if (content.length > 280) {
    throw new Error('Tweet content exceeds 280 characters');
  }
  return true;
};