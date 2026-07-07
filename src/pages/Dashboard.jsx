import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import PortfolioPerformance from '../components/dashboard/PortfolioPerformance'
import Watchlist from '../components/dashboard/Watchlist'
import AllocationPerformance from '../components/dashboard/AllocationPerformance'
import RiskScore from '../components/dashboard/RiskScore'
import IndustryInsights from '../components/dashboard/IndustryInsights'

function Dashboard() {
  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />
      <PortfolioPerformance />
      <Watchlist />

      <div className="grid lg:grid-cols-3 gap-4">
        <AllocationPerformance />
        <RiskScore />
        <IndustryInsights />
      </div>
    </div>
  )
}

export default Dashboard