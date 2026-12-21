import {createFileRoute} from '@tanstack/react-router';
import {Details} from '@/components/vanta/store';
export const Route=createFileRoute('/shop/$modelId')({component:Model});
function Model(){return <Details id={Route.useParams().modelId}/>;}
