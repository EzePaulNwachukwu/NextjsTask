import Image from "next/image";
import Banner from "./sections/Banner";
import Experience from "./sections/Experience";
import Casestudy from "./sections/Casestudy";
import Questionandanswer from "./sections/Quastionandanswer";
import Ratingsec from "./sections/Ratingsec";

export default function Home() {
  return (
    <div className="">
    <Banner/>
    <Experience/>
    <Casestudy/>
    <Questionandanswer/>
    <Ratingsec/>
    
    </div>
  );
}
