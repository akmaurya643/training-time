export const dateList = async() => {
    // const response = await fetch("https://random-data-api.com/api/date/random_date" , {
    const response = await fetch("https://randomuser.me/api/" , {
        method: "GET"
    })
    // console.log(await response.results.json())
    const random_date = await response.results.json();
    return random_date
}