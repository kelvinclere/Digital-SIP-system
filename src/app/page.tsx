import NavBar from "@/components/sip/NavBar";
import HeroSlide from "@/components/sip/HeroSlide";
import PurposeSlide from "@/components/sip/PurposeSlide";
import RolesSlide from "@/components/sip/RolesSlide";
import FlowDiagramSlide from "@/components/sip/FlowDiagramSlide";
import WorkflowSlide from "@/components/sip/WorkflowSlide";
import StatusTrackingSlide from "@/components/sip/StatusTrackingSlide";
import SIPFormDemo from "@/components/sip/SIPFormDemo";
import DashboardDemo from "@/components/sip/DashboardDemo";
import ControlsSlide from "@/components/sip/ControlsSlide";
import FooterSlide from "@/components/sip/FooterSlide";

export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />

      <div id="hero">
        <HeroSlide />
      </div>

      <div id="purpose">
        <PurposeSlide />
      </div>

      <div id="roles">
        <RolesSlide />
      </div>

      <div id="workflow">
        <FlowDiagramSlide />
        <WorkflowSlide />
      </div>

      <div id="status">
        <StatusTrackingSlide />
      </div>

      <div id="demo">
        <SIPFormDemo />
      </div>

      <div id="dashboard">
        <DashboardDemo />
      </div>

      <div id="controls">
        <ControlsSlide />
      </div>

      <FooterSlide />
    </main>
  );
}
