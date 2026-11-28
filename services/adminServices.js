import User from "../models/User.js";
import Request from "../models/Request.js";

const showAllUsers = async () => {
    const users = await User.find();
    return users || [];
};

const getOneUser = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("User didn't find");
    }
    return user;
};

const allRequests = async () => {
    // Popula tanto o professor quanto o monitor
    const requests = await Request.find()
        .populate("professor", "name email")
        .populate("monitor", "name email");
    return requests || [];
};

const getOneRequest = async (requestId) => {
    const request = await Request.findById(requestId)
        .populate("professor", "name email")
        .populate("monitor", "name email");
    if (!request) {
        throw new Error("Didn't find the request.");
    }
    return request;
};

const blockedUser = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Sorry, didn't find this user.");
    }
    if (!user.status) {
        throw new Error("This user already is blocked.");
    }

    const updatedUser = await User.findByIdAndUpdate(userId, { status: false }, { new: true });
    return updatedUser;
};

const desblockedUser = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Sorry, didn't find this user.");
    }
    if (user.status) {
        throw new Error("This user already is desblocked.");
    }

    const updatedUser = await User.findByIdAndUpdate(userId, { status: true }, { new: true });
    return updatedUser;
};

const deleteUser = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Didn't find this user.");
    }
    const deletedUser = await User.findByIdAndDelete(userId);
    return deletedUser;
};

const topUsers = async (limit = 5) => {
    const requests = await Request.find().populate("monitor", "name");
    if (!requests || requests.length === 0) {
        return [];
    }

    let allRequests = {};
    for (let i = 0; i < requests.length; i++) {
        const monitorName = requests[i].monitor?.name;

        if (monitorName) {
            allRequests[monitorName] = (allRequests[monitorName] || 0) + 1;
        }
    }

    const sortedUsers = Object.entries(allRequests).sort((a, b) => b[1] - a[1]);
    const max = Math.min(Number(limit) || 5, sortedUsers.length);
    let topUsersReady = [];

    for (let i = 0; i < max; i++) {
        topUsersReady.push({
            monitor: sortedUsers[i][0],
            total: sortedUsers[i][1]
        });
    }

    // Retorna a lista (mesmo que vazia), sem estourar erro 500
    return topUsersReady;
};

const listUsersActives = async () => {
    const users = await User.find({ status: true });
    return users || [];
};

const listUsersUnactives = async () => {
    const users = await User.find({ status: false });
    return users || [];
};

const reportGeneral = async () => {
    const users = await showAllUsers();
    const usersActive = await listUsersActives();
    const usersUnactives = await listUsersUnactives();
    const topFive = await topUsers(5);
    const requests = await Request.find()
        .populate("professor", "name email")
        .populate("monitor", "name email");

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
        allRequests: requestsSorted
    };
};

export default {
    showAllUsers,
    getOneUser,
    allRequests,
    getOneRequest,
    blockedUser,
    desblockedUser,
    deleteUser,
    topUsers,
    listUsersActives,
    listUsersUnactives,
    reportGeneral
};
