import React, { useState } from 'react'
import { useWeb3 } from '../context/Web3Context'
import { ethers } from 'ethers'

const TestContract = () => {
  const { contract, account } = useWeb3()
  const [result, setResult] = useState('')

  const testCreateTweet = async () => {
    try {
      setResult('Testing...')
      
      // Test with minimal content
      const testContent = 'Test tweet ' + Date.now()
      const POST_FEE = ethers.utils.parseEther('0.001')
      
      // Try to estimate gas first
      const gasEstimate = await contract.estimateGas.createTweet(testContent, {
        value: POST_FEE
      })
      
      setResult(`Gas estimate: ${gasEstimate.toString()}`)
      
      // Send transaction
      const tx = await contract.createTweet(testContent, {
        value: POST_FEE,
        gasLimit: gasEstimate.mul(120).div(100)
      })
      
      setResult(`Transaction sent: ${tx.hash}`)
      
      const receipt = await tx.wait()
      setResult(`✅ Success! Tweet created. Hash: ${receipt.transactionHash}`)
      
    } catch (error) {
      console.error('Test failed:', error)
      setResult(`❌ Error: ${error.message}`)
    }
  }

  if (!contract) return null

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 mb-4">
      <h3 className="font-bold text-gray-300 mb-2">🔧 Contract Test</h3>
      <button
        onClick={testCreateTweet}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
      >
        Test Create Tweet
      </button>
      {result && (
        <pre className="mt-2 text-xs text-gray-400 bg-gray-900 p-2 rounded overflow-auto max-h-32">
          {result}
        </pre>
      )}
    </div>
  )
}

export default TestContract