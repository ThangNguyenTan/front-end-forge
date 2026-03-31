import { getChallengeById } from '@/lib/coding-data';
import { ChallengeIDE } from '@/components/challenge/ChallengeIDE';
import { notFound } from 'next/navigation';

interface ChallengePageProps {
  params: {
    id: string;
  };
}

export default async function ChallengePage({ params }: ChallengePageProps) {
  const challenge = getChallengeById(params.id);

  if (!challenge) {
    notFound();
  }

  return (
    <div className="h-screen overflow-hidden">
      <ChallengeIDE challenge={challenge} />
    </div>
  );
}
