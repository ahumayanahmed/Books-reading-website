import React, { useContext, useState } from 'react';
import { Bookscontext } from '../context/Context';
  

import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Readlist from './list/Readlist';
import Wishlist from './list/Wishlist';

const Bookspage = () => {
    const [sort,setsort]=useState("")


const {storebook} = useContext(Bookscontext)

    return (

        <>
        <div className='flex justify-center mt-10'>
    <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn m-1">Sort By: {sort}</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>setsort('pages')}><a>pages</a></li>
    <li onClick={()=>setsort('Rating')}><a>Rating</a></li>
  </ul>
</div>
</div>
        
         <div className='mt-10 w-[85%] mx-auto'>




             <Tabs>
    <TabList>
      <Tab>ReadList</Tab>
      <Tab>Wishlist</Tab>
    </TabList>

    <TabPanel>
      <Readlist sort={sort}/>
    </TabPanel>
    <TabPanel>
      <Wishlist sort={sort}/>
    </TabPanel>
  </Tabs>
        </div>
        </>
       
    );
};

export default Bookspage;