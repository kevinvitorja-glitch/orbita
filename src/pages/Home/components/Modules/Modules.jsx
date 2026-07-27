import FinanceCard from "../FinanceCard/FinanceCard";
import MemoriesCard from "../MemoriesCard/MemoriesCard";
import PlanningCard from "../PlanningCard/PlanningCard";
import ProfileCard from "../ProfileCard/ProfileCard";

function Modules() {
  return (
    <div className="modules-grid">
      <FinanceCard />
      <MemoriesCard />
      <PlanningCard />
      <ProfileCard />
    </div>
  );
}

export default Modules;