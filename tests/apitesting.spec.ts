import {test,expect} from '@playwright/test';
import { request } from 'node:http';

test('get post returns 200', async ({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const body=await response.json();
    expect(body.id).toBe(1);
})
