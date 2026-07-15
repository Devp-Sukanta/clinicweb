

// export const ApiRequests = async function (path, method = "POST", bodyObj, headers) {
//     // console.log(path,'path')
//     let requestOptions = {
//         method: method,
//         mode: "cors",
//         headers: {
//             "Content-Type": "application/json",
//             ...headers
//         },
//         credentials: 'include',
//     };

//     // Only include body if method is not GET
//     if (method !== "GET") {
//         requestOptions.body = JSON.stringify(bodyObj);
//     }

//     // console.log(`${import.meta.env.API_URL}${path}`,'url')
//     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, requestOptions);
//     const data = await response.json();
//     return data;
// }

export const ApiRequests = async (
    path,
    method = "POST",
    body = null,
    headers = {}
) => {

    const requestOptions = {
        method,
        mode: "cors",
        credentials: "include",
        headers: {
            ...headers,
        },
    };

    if (method !== "GET" && body) {

        if (body instanceof FormData) {

            // Let the browser set multipart/form-data boundary
            requestOptions.body = body;

        } else {

            requestOptions.headers["Content-Type"] = "application/json";
            requestOptions.body = JSON.stringify(body);

        }

    }

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${path}`,
        requestOptions
    );

    const data = await response.json();

    return data;
};