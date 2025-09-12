import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../context/AuthContext';

import { getCredit, topupCredit } from '../../services/credit';

import './CreditTopUp.css';
import CreditTopUpSkeleton from './CreditTopUpSkeleton';

const CreditTopUp = () => {
  const [loading, setLoading] = useState(true);
  const {user} = useAuth();
  const [currentCredit, setCurrentCredit] = useState(0);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [topUpAmount, setTopUpAmount] = useState('');

  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const presetAmounts = [5, 10, 100, 300, 500, 1000];


  useEffect(()=> {

    // setLoading(true);
    // const timer = setTimeout(()=>{
    //   setCurrentCredit(100);
    //   setLoading(false);
    // }, 1500);

    // return ()=> clearTimeout(timer);

    const fetchCredit = async ()=>{

      try{
        setLoading(true);

        const response = await getCredit();

        setCurrentCredit(response.data.credit);
        

      }catch(err){

        console.error("Error fetching credit: ", err);

        const errMsg = err.response?.status === 401 ? 'Please login to view your credit information.': 'Failed to load credit data.';
        setMessage({text: errMsg , type: 'error'});
 
      }finally{
        const timer = setTimeout(()=>{

          setLoading(false);

        },1500);

        return () => clearTimeout(timer);
      }

    }

    fetchCredit();

  }, []); 

  const handlePresetClick = (amount: number) => {
    setTopUpAmount(amount.toString());
    setSelectedPreset(amount);
  };

  const handleInputChange = (e) => {

    const value = e.target.value.replace(/[^0-9]/g, '');
    setTopUpAmount(value);
    setSelectedPreset(null);

  };

  const handleTopUpSubmit = (e) => {
    e.preventDefault();

    const amountToAdd = parseInt(topUpAmount, 10);

    if(isNaN(amountToAdd) || amountToAdd <= 0){
      setMessage({text: 'Please enter a valid amount (must be greater than 0)' , type: 'error'});
      return;
    }

    console.log(`Adding amount: ${amountToAdd} $...`);

    const newCredit = currentCredit + amountToAdd;
    setCurrentCredit(newCredit);

    setMessage({
      text: `Top-up successful! You have added ${amountToAdd} $ Your new balance is ${newCredit}`,
      type: 'success'
    });

    setTopUpAmount('');
    setSelectedPreset(null);

  };

  useEffect(() =>{

    if(message.text){

      const timer = setTimeout(() =>{
        setMessage({text: '' , type: ''});
      }, 5000);
      return () => clearTimeout(timer);
    }

  }, [message]);

  if(loading){

    return <CreditTopUpSkeleton />

  }

  return (
    <div className='credit-topup-container'>
      <h2>Credit Top-up</h2>
      <div className='credit-display'>
        Balance: <span>{currentCredit.toLocaleString()}</span> $
      </div>
      <form onSubmit={handleTopUpSubmit} className='topup-form'>
        <label htmlFor='amount'>Select the amount to top up</label>
        <div className='preset-buttons'>
          {presetAmounts.map((amount) => (
            <Button
              key={amount}
              onClick={() => handlePresetClick(amount)}
              type='button'
              className={selectedPreset === amount ? 'active' : ''}
            >
              {amount}
            </Button>
          ))}
        </div>
        <Input
          value={topUpAmount}
          placeholder='Or enter your own amount'
          className='amount-input'
          type='text'
          id='amount'
          onChange={handleInputChange}
        />
        <Button type='submit' className='submit-button'>
          Confirm Top-up
        </Button>
      </form>
      {message.text && (<div className={`message ${message.type}`}>{message.text}</div>)}
    </div>
  );
};

export default CreditTopUp;
