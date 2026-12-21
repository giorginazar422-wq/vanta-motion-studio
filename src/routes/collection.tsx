import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {Collection} from '@/components/vanta/collection';
import {metadata,PageHeading} from '@/components/vanta/layout';
export const Route=createFileRoute('/collection')({validateSearch:z.object({q:z.string().optional(),type:z.string().optional()}),head:()=>metadata('The collection','Discover, compare and configure the exceptional VANTA concept collection.'),component:CollectionPage});
function CollectionPage(){const {q,type}=Route.useSearch();const navigate=Route.useNavigate();return <><PageHeading number="02" title="RARE BY DESIGN." accent="YOURS BY CHOICE." description="Four expressions of the extraordinary. Find the one that speaks your language."/><Collection q={q??''} type={type??'All'} onSearch={q=>navigate({search:prev=>({...prev,q}) ,replace:true})} onType={type=>navigate({search:prev=>({...prev,type})})}/></>}
