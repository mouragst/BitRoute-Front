import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { PasteData } from '@/types/PasteData';
import Loading from '@/components/ContentPage/Loading';
import Content from '@/components/ContentPage/Content';
import publicPastes from '@/mocks/public_pastes.json';

export default function ContentPage() {
  const { shortlink } = useParams<{ shortlink: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [paste, setPaste] = useState<PasteData | null>(null);

  function getTitleFromShortlink(shortlink: string): string {
    const titles: Record<string, string> = {
      '10WaqVa': 'API Configuration Example',
      '2oiw9WN': 'React Component Setup',
      '4KYY3dP': 'Database Schema',
      '68VDvPo': 'Docker Compose Config',
      '4prBMkC': 'Nginx Configuration',
    };
    return titles[shortlink] || shortlink;
  }

  useEffect(() => {
    const loadPaste = async () => {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 10000));

      if (!shortlink) {
        navigate('/404');
        return;
      }

      const mockData = (publicPastes as Record<string, PasteData>)[shortlink];

      if (!mockData) {
        navigate('/404');
        return;
      }

      const pasteData: PasteData = {
        ...mockData,
        title: getTitleFromShortlink(shortlink),
        visibility: 'public',
        author: 'Anonymous',
        views: Math.floor(Math.random() * 1000) + 100,
      };

      setPaste(pasteData);
      setLoading(false);
    };

    loadPaste();
  }, [shortlink, navigate]);

  if (loading) {
    return <Loading />;
  }

  if (!paste) {
    return null;
  }

  return <Content paste={paste} shortlink={shortlink || ''} />;
}
