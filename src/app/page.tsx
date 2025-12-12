import Image from "next/image";
import Productivy from "./UI/Productivy";
import UserComment from "./UI/UserComment";
import RobustFeatures from "./UI/RobustFeatures";
import HarmonizeSchedule from "./UI/HarmonizeSchedule";
import MindfulTask from "./UI/MindfulTask";
import ProductivitySelfCare from "./UI/ProductivitySelfCare";
import UnleashProductivity from "./UI/UnleashProductivity";

export default function Home() {
  return (
    <>
      <Productivy />
      <UserComment />
      <RobustFeatures />
      <HarmonizeSchedule />
      <MindfulTask />
      <ProductivitySelfCare />
      <UnleashProductivity />
    </>
  );
}
