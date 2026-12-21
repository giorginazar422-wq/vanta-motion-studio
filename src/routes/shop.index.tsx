import {createFileRoute} from '@tanstack/react-router';
import {Catalog} from '@/components/vanta/store';
import {metadata} from '@/components/vanta/layout';
export const Route=createFileRoute('/shop/')({head:()=>metadata('Concept Shop','Explore the VANTA concept collection.'),component:Catalog});
