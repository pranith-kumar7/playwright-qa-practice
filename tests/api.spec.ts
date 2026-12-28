import {test,expect} from '@playwright/test';
import { request } from 'node:http';

test('test 1', async ({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const body=await response.json();
    expect(body.userId).toBe(1);
})

test('post and assert 201', async ({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/posts',{
        data:{
            title:'Playwright tests',
            body:'testing post request',
            userId:1
        }
    });
    expect(response.status()).toBe(201);
})