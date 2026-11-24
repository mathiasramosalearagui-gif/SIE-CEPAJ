import User from "../models/User.js";
import Request from "../models/Request.js"

const showAllUsers = async () => {
    const users = await User.find()
    if (!users) {
        throw new Error("Didnt find users")
    }
    return users
}

const getOneUser = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("User didnt find")
    }

    return user
}

const allRequest = async () => {
    const requests = await Request.find()
    if (!requests) {
        throw new Error("Didnt find requests")
    }

    return requests
}

const getOneRequest = async (requestId) => {
    const request = await Request.findById(requestId)
    if (!request) {
        throw new Error("Didnt find the request.")
    }

    return request
}

const blockedUser = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry, didnt find this user.")
    }
    if (!user.status) {
        throw new Error("This user already is blocked.")
    }

    const updatedUser = await User.findByIdAndUpdate(userId, { status: false })
    return updatedUser
}

const desblockedUser = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry, didnt find this user.")
    }
    if (user.status) {
        throw new Error("This user already is desblocked.")
    }

    const updatedUser = await User.findByIdAndUpdate(userId, { status: true })
    return updatedUser
}

const deleteUser = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Didnt find this user.")
    }
    const deletedUser = await User.findByIdAndDelete(userId)
    return deletedUser
}

const topUsers = async (limit) => {
    const requests = await Request.find().populate("monitor", "name")
    if (!requests) {
        throw new Error("Didnt find requests for we compare.")
    }

    let allRequests = {};
    for (let i = 0; i < requests.length; i++) {
        const monitorName = requests[i].monitor?.name;

        if (monitorName) {
            if (!allRequests[monitorName]) {
                allRequests[monitorName] = 1;
            } else {
                allRequests[monitorName] += 1;
            }
        }
    }
    const sortedUsers = Object.entries(allRequests).sort((a, b) => b[1] - a[1]);
    let topUsersReady = [];
    const max = Math.min(limit, sortedUsers.length);

    for (let i = 0; i < max; i++) {
        topUsersReady.push({
            monitor: sortedUsers[i][0],
            total: sortedUsers[i][1]
        });
    }

    if (topUsersReady.length === 0) {
        throw new Error("Didn't find users");
    }

    return topUsersReady;
}

const listUsersActives = async () => {
    const users = await User.find({ status: true })
    if (!users) {
        throw new Error("Didnt find users")
    }
    return users
}

const listUsersUnactives = async () => {
    const users = await User.find({ status: false })
    if (!users) {
        throw new Error("Didnt find users")
    }
    return users
}

const reportGeneral = async () => {
    const users = await showAllUsers()
    const usersActive = await listUsersActives()
    const usersUnactives = await listUsersUnactives()
    const topFive = await topUsers(5)
    const requests = await Request.find()
    let requestsSorted = {
        allRequests: {
            total: requests.length,
            requests
        },
        pendent: {
            total: 0,
            requests: []
        },
        acepted: {
            total: 0,
            requests: []
        },
        finished: {
            total: 0,
            requests: []
        },
        canceled: {
            total: 0,
            requests: []
        }
    };

    for (let i = 0; i < requests.length; i++) {
        if (requests[i].status === "Pendente") {
            requestsSorted.pendent.total += 1;
            requestsSorted.pendent.requests.push(requests[i]);
        } else if (requests[i].status === "Aceita") {
            requestsSorted.acepted.total += 1;
            requestsSorted.acepted.requests.push(requests[i]);
        } else if (requests[i].status === "Concluída") {
            requestsSorted.finished.total += 1;
            requestsSorted.finished.requests.push(requests[i]);
        } else if (requests[i].status === "Cancelada") {
            requestsSorted.canceled.total += 1;
            requestsSorted.canceled.requests.push(requests[i]);
        }
    }

    return {
        allUsers: users,
        allUsersActives: usersActive,
        allUsersUnactives: usersUnactives,
        topFiveUsers: topFive,
        allRequests:requestsSorted
    }
}

export default {
    showAllUsers,
    getOneUser,
    allRequest,
    getOneRequest,
    blockedUser,
    desblockedUser,
    deleteUser,
    topUsers,
    listUsersActives,
    listUsersUnactives,
    reportGeneral
}