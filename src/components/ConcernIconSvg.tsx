import React from 'react';

export type ConcernIconType =
  | 'women'
  | 'weight'
  | 'diabetes'
  | 'heart'
  | 'gut'
  | 'mother'
  | 'care'
  | 'organ'
  | 'sports'
  | 'thyroid'
  | 'energy'
  | 'kid'
  | 'oneone'
  | 'cap'
  | 'rings'
  | 'couple'
  | 'ageing'
  | 'office'
  | 'unsure';

export const ConcernIconSvg: React.FC<{
  type: ConcernIconType;
  className?: string;
}> = ({ type, className = 'w-6 h-6' }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {type === 'women' && (
        <>
          <circle cx="12" cy="9" r="5" />
          <path d="M12 14v7M9 18h6" />
        </>
      )}
      {type === 'weight' && (
        <>
          <rect x="3.5" y="4" width="17" height="16" rx="4.5" />
          <path d="M8 10a4 4 0 0 1 8 0" />
          <path d="M12 10l1.8-2.2" />
        </>
      )}
      {type === 'diabetes' && (
        <>
          <path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6z" />
          <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
        </>
      )}
      {type === 'heart' && (
        <>
          <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
          <path d="M6.5 12h3l1.5-2.5 2 5 1.5-2.5h3" />
        </>
      )}
      {type === 'gut' && (
        <path d="M8 3.5v3.5a3 3 0 0 0 3 3h2.5a3 3 0 0 1 0 6H10a2.5 2.5 0 0 0 0 5h6" />
      )}
      {type === 'mother' && (
        <>
          <circle cx="9" cy="7" r="3" />
          <circle cx="16.5" cy="11" r="2.2" />
          <path d="M3.5 20.5a5.5 5.5 0 0 1 11 0M13 20.5a3.5 3.5 0 0 1 7 0" />
        </>
      )}
      {type === 'care' && (
        <>
          <path d="M12 3l7 3v5.2c0 4.6-3.1 7.8-7 9.8-3.9-2-7-5.2-7-9.8V6z" />
          <path d="M12 9v6M9 12h6" />
        </>
      )}
      {type === 'organ' && (
        <>
          <path d="M9.5 4C5.5 4 4 8 4 12s1.5 8 5.5 8c3.2 0 3.6-3 2.4-5-.9-1.6-.9-2.4 0-4 1.2-2 .8-7-2.4-7z" />
          <path d="M15 12h5M17.5 9.5v5" />
        </>
      )}
      {type === 'sports' && (
        <>
          <circle cx="12" cy="15" r="5" />
          <path d="M8.5 3.5l3.5 6.5 3.5-6.5" />
          <path d="M12 13v4" />
        </>
      )}
      {type === 'thyroid' && (
        <>
          <path d="M12 9v11" />
          <path d="M12 10c-1.5-3.5-6.5-4.5-7.5-1.5S6 16 9.5 15.5c1.5-.2 2.5-1.6 2.5-3.5" />
          <path d="M12 10c1.5-3.5 6.5-4.5 7.5-1.5S18 16 14.5 15.5c-1.5-.2-2.5-1.6-2.5-3.5" />
        </>
      )}
      {type === 'energy' && (
        <path d="M13.5 3L5.5 13.5h6L10.5 21l8-10.5h-6z" />
      )}
      {type === 'kid' && (
        <>
          <circle cx="12" cy="6.5" r="3" />
          <path d="M7 21v-5.5a5 5 0 0 1 10 0V21" />
          <path d="M9.5 21v-3M14.5 21v-3" />
        </>
      )}
      {type === 'oneone' && (
        <>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
          <path d="M15 5.5h5.5v4.5H18l-2 1.8V10h-1z" />
        </>
      )}
      {type === 'cap' && (
        <>
          <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
          <path d="M6.5 11.5v4c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4" />
          <path d="M21.5 9.5v5" />
        </>
      )}
      {type === 'rings' && (
        <>
          <circle cx="9" cy="14" r="5" />
          <circle cx="15" cy="14" r="5" />
          <path d="M10.5 4.5L12 3l1.5 1.5L12 6.5z" />
        </>
      )}
      {type === 'couple' && (
        <>
          <circle cx="8" cy="8" r="2.8" />
          <circle cx="16" cy="8" r="2.8" />
          <path d="M3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0" />
        </>
      )}
      {type === 'ageing' && (
        <>
          <path d="M12 21V11" />
          <path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z" />
          <path d="M12 14c0-3-2.3-5.5-5.5-5.5 0 3 2.5 5.5 5.5 5.5z" />
        </>
      )}
      {type === 'office' && (
        <>
          <rect x="4" y="3.5" width="11" height="17" rx="1.5" />
          <path d="M15 9h4a1 1 0 0 1 1 1v10.5H4" />
          <path d="M7.5 7.5h1M10.5 7.5h1M7.5 11h1M10.5 11h1M7.5 14.5h1M10.5 14.5h1" />
        </>
      )}
      {type === 'unsure' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.7 9.5a2.4 2.4 0 1 1 3.3 2.2c-.6.3-1 .8-1 1.5v.6" />
          <circle cx="12" cy="16.6" r=".4" />
        </>
      )}
    </svg>
  );
};
