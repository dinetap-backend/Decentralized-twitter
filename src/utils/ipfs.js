import { create } from 'ipfs-http-client';
import toast from 'react-hot-toast';

// Configure IPFS client
const projectId = process.env.NEXT_PUBLIC_INFURA_PROJECT_ID;
const projectSecret = process.env.NEXT_PUBLIC_INFURA_PROJECT_SECRET;
const auth = 'Basic ' + Buffer.from(projectId + ':' + projectSecret).toString('base64');

const client = create({
  host: 'ipfs.infura.io',
  port: 5001,
  protocol: 'https',
  headers: {
    authorization: auth,
  },
});

export const uploadToIPFS = async (content, image) => {
  try {
    let imageUrl = '';
    
    // Upload image if exists
    if (image) {
      const imageResult = await client.add(image);
      imageUrl = `https://ipfs.infura.io/ipfs/${imageResult.path}`;
    }
    
    // Create tweet metadata
    const tweetData = {
      content,
      image: imageUrl,
      timestamp: Date.now(),
      version: '1.0.0'
    };
    
    // Upload to IPFS
    const result = await client.add(JSON.stringify(tweetData));
    
    return result.path;
  } catch (error) {
    console.error('IPFS upload error:', error);
    toast.error('Failed to upload to IPFS');
    throw error;
  }
};

export const getFromIPFS = async (hash) => {
  try {
    const url = `https://ipfs.infura.io/ipfs/${hash}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('IPFS fetch error:', error);
    return null;
  }
};