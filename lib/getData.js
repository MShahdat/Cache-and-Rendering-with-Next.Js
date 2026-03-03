

export const getData = async (apiUrl, caller, options = {}) => {
const url = new URL(apiUrl);

console.log(`[${caller}]: fetching ${url.pathname} started`)

const startTime = performance.now();

const res = await fetch(apiUrl, options);

const endTime = performance.now();

const duration = (endTime - startTime).toFixed(2);

if(!res.ok){
  console.log(`fetch url ${url.pathname} failed`);
  throw new Error(`[${caller}]: failed to fetch ${url.pathname}`);
}

const data = await res.json();
console.log(`[${caller}]: fetching ${url.pathname} completed in ${duration}ms`)

return data

}