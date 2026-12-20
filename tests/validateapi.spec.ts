import { test, expect } from '@playwright/test';  
import { request } from 'http';




test('validat API', async({request})=>{

    const respons = await request.get('https://automationexercise.com/api/productsList');
    const body = await respons.json();

    headers : {
        
    }
 data : {
    name : "anshuman"
    id : "223343"
 }
   
});