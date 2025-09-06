
async function getAccessToken() {
  const res = await axios({
    url: `process.env.PAYPAL_BASEURL/v1/oauth2/token`,
    method: 'POST',
    auth: {
      username: "AZJF1e2HZieTLgbr_jNHF6XN7UyPpyWnjbkEUOUqf8sf3UfHETjeyZVytw5m4W53qUxZM2Crm5zfTyt9",
      password:"EF0I1PonfAQd9tJeadu43NmXtO7ilTeCPWEUNO1rMZSmxRnfBqNz8-KVNf3m5YMYfhK5dtR3UBLdVGZJ"
    },
  });
  return data.access_token;
}

module.exports=getAccessToken