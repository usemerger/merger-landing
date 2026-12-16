import LegacyHome from './LegacyHome';
import FunnelHome from './funnel/FunnelHome';
import {metadata as legacyMetadata} from './LegacyHome';
const title='Merger — Unified inbox & deal desk for dealmakers';
const description='Merger: a unified inbox and deal desk for dealmakers. Bring messaging conversations, contacts and next steps together on iPhone, Mac and Windows.';
export const metadata=process.env.MERGER_FUNNEL_VERSION==='3'?{
  ...legacyMetadata,title:{absolute:title},description,
  openGraph:{...legacyMetadata.openGraph,title,description},
}:legacyMetadata;
export default function Home(){
  return process.env.MERGER_FUNNEL_VERSION==='3'?<FunnelHome/>:<LegacyHome/>;
}
