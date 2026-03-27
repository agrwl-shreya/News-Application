export  const getNewsByApi = async (category = 'all') => {
    let response =  await fetch(`https://newsapi.org/v2/everything?q=${category}&apiKey=12e05e29b90242a7afd9db12e72fc27f`)
 
    let data = await response.json();
 
    return data.articles
 }