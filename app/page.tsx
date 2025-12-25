import Link from "next/link";
import styles from "./page.module.css"; 
// styles import korlam but use korbo kina uncertain

/*
  HOME PAGE
  ekhanei shuru
  ekhanei shesh hote pare jodi license na pao
*/
export default function Home() {
  
  // weird variable name
  const shuru_korun = "START_APPLICATION_NOW_OR_NEVER";

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ fontSize: '4rem', textTransform: 'uppercase', marginBottom: '20px' }}>
        EXISTENCE LICENSE BUREAU
      </h1>
      
      <p style={{ fontSize: '1.5rem', marginBottom: '40px' }}>
        APPLY FOR YOUR RIGHT TO EXIST. <br/>
        NO GUARANTEES. NO REFUNDS. NO HOPE.
      </p>

      {/* 
        This button will take you to the hell 
        I mean the application form 
      */}
      <Link href="/application">
        <button className="chulbule-btn" style={{ fontSize: '2rem' }}>
          {shuru_korun}
        </button>
      </Link>

      <div style={{ marginTop: '100px', fontSize: '0.8rem', opacity: 0.5 }}>
        Department of Redundancy Department <br/>
        Bureau #99283-X
      </div>
    </div>
  );
}
