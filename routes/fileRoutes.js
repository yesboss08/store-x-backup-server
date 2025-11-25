import express from "express"
import cheeckId from "../middlewares/CheeckId.js"
import {CreateFile,DeleteFile,GetFile,RenameFile} from "../controllers/fileController.js"
import {AdminCheeck} from '../middlewares/AdminCheeck.js'
import {isAllowedTOAccess} from "../utils/permission/permission.js"
import fileModel from "../Models/fileModel.js"
import userModels from "../Models/userModel.js"
import directoryModel from "../Models/directoryModel.js"
import { StorageCheeck } from "../middlewares/FileUploadAllowed.js"

const router = express.Router()

router.param("fileId", cheeckId)
router.post('/:parentid?',StorageCheeck,CreateFile)
router.route("/:fileId").get(GetFile).patch(RenameFile).delete(DeleteFile)

//admin and owner file routes for acessing the users
router.param('userId', cheeckId)
router.param('parentid', cheeckId)
router.get('/:userId?/:fileId',AdminCheeck, GetFile)
router.post('/:userId?/:parentid?',AdminCheeck ,CreateFile)
router.delete('/:userId?/:fileId',AdminCheeck ,DeleteFile )
router.patch('/:userId?/:fileId',AdminCheeck,RenameFile)


    //find the user is ellegible to acesse the file or not
const fileAccess = async (userId, action, currentUserRole)=>{
    const targetedUserData = await userModels.findById(userId)
    if(targetedUserData){
     const isAllowed =  isAllowedTOAccess(currentUserRole ,action , targetedUserData.role)
     return isAllowed
    }
}

export default router


