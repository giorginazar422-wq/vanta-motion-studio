import {createFileRoute} from '@tanstack/react-router';
import {Checkout} from '@/components/vanta/store';
import {metadata} from '@/components/vanta/layout';
export const Route=createFileRoute('/checkout')({head:()=>metadata('Demo Checkout','Simulate a VANTA order without paying.'),component:Checkout});
