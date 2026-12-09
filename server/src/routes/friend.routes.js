const express = require("express");
const router = express.Router();
const protect = require("../middlewares/auth");
const {
    searchUsers,
    sendRequest,
    getRequests,
    respondRequest,
    getFriends
} = require("../controllers/friend.controller");

// ALL friends routes require authentications
router.use(protect);
//search users
router.get("/search", searchUsers);
// send friend request
router.post("/request/:userId", sendRequest);
// get incoming requests
router.get("/requests", getRequests);
// accept or reject request
router.patch("/:id/respond", respondRequest);
// get accepted friends
router.get("/", getFriends);
module.exports = router;