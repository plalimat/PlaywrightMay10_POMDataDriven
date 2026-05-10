export function getCurrentDateTime() {

    const now = new Date();

    const formattedDate =
        now.getFullYear() + "-" +
        (now.getMonth() + 1) + "-" +
        now.getDate();

    const formattedTime =
        now.getHours() + ":" +
        now.getMinutes() + ":" +
        now.getSeconds();

    return formattedDate + " " + formattedTime;
}