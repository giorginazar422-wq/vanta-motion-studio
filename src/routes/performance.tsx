import {createFileRoute} from '@tanstack/react-router';
import {Cinema} from '@/components/vanta/cinema';
import {metadata,PageHeading} from '@/components/vanta/layout';
import {mediaUrl} from '@/lib/site';
import racing from '@/assets/racing-long.mp4.asset.json';
import {vehicles} from '@/lib/vanta';
export const Route=createFileRoute('/performance')({head:()=>metadata('Performance','A scroll-controlled racing experience. Discover the engineering and specifications of the VANTA concept collection.'),component:Performance});
function Performance(){return <><PageHeading number="03" title="ENGINEERED TO FEEL." accent="BUILT TO THRILL." description="A symphony of power, precision and control. Scroll through the circuit to bring the Noctis V12 to life."/><Cinema src={mediaUrl(racing)} performance/><section className="section"><span className="eyebrow">TECHNICAL DOSSIER / CONCEPT SERIES</span><h2>THE NUMBERS.<br/><em>THE FEELING IS YOURS.</em></h2><p className="body-muted">Illustrative specifications for the VANTA concept collection. Generated imagery does not represent vehicles available for sale.</p><div className="spec-table"><table><thead><tr><th>MODEL</th><th>POWER</th><th>0–100 KM/H</th><th>TOP SPEED</th><th>ENGINE</th></tr></thead><tbody>{vehicles.map(v=><tr key={v.id}><th>{v.name}</th><td>{v.power} HP</td><td>{v.sprint} SEC</td><td>{v.speed} KM/H</td><td>{v.engine}</td></tr>)}</tbody></table></div></section></>}
