import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  function StartRec() {
    fetch("/api/v1/start", {
      method: "POST"
    });
  };
  
  function StopRec() {
    fetch("/api/v1/stop", {
      method: "POST"
    });
  };
  
  return (
    <div>
      <button> Start Rec </button>
      <button> Stop Rec </button>
    </div>
  );
}
