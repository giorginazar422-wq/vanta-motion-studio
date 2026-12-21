import {createFileRoute} from '@tanstack/react-router';
import {CartView} from '@/components/vanta/store';
import {metadata} from '@/components/vanta/layout';
export const Route=createFileRoute('/cart')({head:()=>metadata('Cart','Review your VANTA concept selection.'),component:CartView});
