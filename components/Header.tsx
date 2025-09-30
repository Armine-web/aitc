'use client'
import React, { useEffect, useState } from 'react';

interface ContentType {
  sys: { id: string };
  name: string;
}

const SPACE_ID = '9y9ucpt05qym';
const ACCESS_TOKEN = 'CL8G1qNEhfEz7PDfPvo4OEwjmeb9jBk17f2r1WRs39c';

export const Header: React.FC = () => {
  const [contentTypes, setContentTypes] = useState<ContentType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContentTypes = async () => {
      try {
        const res = await fetch(
          `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/content_types`,
          {
            headers: {
              Authorization: `Bearer ${ACCESS_TOKEN}`,
              'Content-Type': 'application/json',
            },
          }
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setContentTypes(data.items);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(String(err));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContentTypes();
  }, []);

  if (loading) return <div>Loading content types...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="shadow-[0px_1px_16px_0px_rgba(167,171,255,0.42)]">
      <ul className='container mx-auto py-5 flex justify-between items-center '>
        {contentTypes.map((ct) => (
          <li key={ct.sys.id}>
            <strong>{ct.name}</strong> 
          </li>
        ))}
      </ul>
    </div>
  );
};
