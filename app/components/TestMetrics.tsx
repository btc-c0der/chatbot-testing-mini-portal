'use client'

interface TestMetrics {
  totalTests: number
  passedTests: number
  avgResponseTime: number
  errorRate: number
}

export default function TestMetrics({ totalTests, passedTests, avgResponseTime, errorRate }: TestMetrics) {
  const successRate = totalTests > 0 ? (passedTests / totalTests * 100).toFixed(1) : '0'
  
  return (
    <div className="metrics-panel">
      <h3>Test Metrics</h3>
      <div className="metric">
        <span>Success Rate:</span>
        <span className={`value ${parseFloat(successRate) > 80 ? 'good' : 'warning'}`}>
          {successRate}%
        </span>
      </div>
      <div className="metric">
        <span>Avg Response:</span>
        <span className={`value ${avgResponseTime < 2000 ? 'good' : 'warning'}`}>
          {avgResponseTime}ms
        </span>
      </div>
      <div className="metric">
        <span>Error Rate:</span>
        <span className={`value ${errorRate < 5 ? 'good' : 'warning'}`}>
          {errorRate.toFixed(1)}%
        </span>
      </div>
    </div>
  )
}