import React from 'react';
import { Skeleton } from '../../components/ui/skeleton';

const CreditTopUpSkeleton = () => {
  return (
    <div className='credit-topup-container'>
      <Skeleton
        style={{ margin: '0 auto 24px auto', height: '36px', width: '60%' }}
      />

      <Skeleton style={{ marginBottom: '24px', height: '78px' }} />

      <Skeleton
        style={{ marginBottom: '12px', height: '24px', width: '70%' }}
      />

      <div className='preset-buttons'>
        <Skeleton style={{ height: '46px' }} />
        <Skeleton style={{ height: '46px' }} />
        <Skeleton style={{ height: '46px' }} />
        <Skeleton style={{ height: '46px' }} />
      </div>

       <Skeleton style={{ height: '48px' , marginBottom: '20px' }} />

       <Skeleton style={{ height: '52px'}} />

    </div>
  );
};

export default CreditTopUpSkeleton;
