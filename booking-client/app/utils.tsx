export const getDate = () => {
    // We get date in ISO format YYYY/MM/DD
    return (new Date()).toISOString().split('T')[0]
}

export const getTime = () => {
    //We get HH::MM in 24 Hhr format
    const formatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false  // Using 24-hour format;
    });
    return formatter.format(new Date());
}