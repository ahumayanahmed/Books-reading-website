import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';
export const Bookscontext = createContext();

const Context = ({children}) => {

const [wiselist,setwiselist]=useState([])
  const [storebook,setstorebook]=useState([])
const handler=(currntbook)=>{
const isexist = storebook.find((boi)=>boi.bookId===currntbook.bookId)
if(isexist){
    toast.error("already exist")
}
else{
    setstorebook([...storebook, currntbook])
    toast.success("successfuly added")
}

}

const wishandler=(currntbook)=>{

    const isexistlist=storebook.find((book)=>book.bookId===currntbook.bookId)

    if(isexistlist){
        toast.error("already exist")
        return
    }


const isexist = wiselist.find((boi)=>boi.bookId===currntbook.bookId)
if(isexist){
    toast.error("already exist")
}
else{
    setwiselist([...wiselist, currntbook])
    toast.success("successfuly added")
}

}



    const data={
       storebook,
       setstorebook,
       handler,
       wiselist,
       setwiselist,
       wishandler
    }
        
    
    return <Bookscontext.Provider value={data}>
        {children}
    </Bookscontext.Provider>
};

export default Context;