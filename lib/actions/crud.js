import { ObjectId } from 'mongodb';
import { client } from '@/lib/db/mongo-conn'
import { dbnames } from '@/lib/globals/db_names';

// returns one user specified by the given id. If no user exists,
// returns null.
// If an error has occurred, catches and returns the error.
export async function getUserData(id) {
    let data;
    try {
        const coll = client.db(dbnames.MAIN_DB).collection(dbnames.USERS_COLL);
        data = await coll.findOne({ _id: ObjectId.createFromHexString(id) });
    } catch (e) {
        return e;
    } finally {
        if (data) {
            // Clean the data to encapsulate-out the Mongo datatypes.
            data._id = data._id.toString();
        } else {
            return null;
        }
        return data;
    }
}

// returns all the users. if no users, returns null.
export async function getAllUserData() {
    let resultCursor;
    let resultObjs;
    try {
        const coll = client.db(dbnames.MAIN_DB).collection(dbnames.USERS_COLL);
        resultCursor = await coll.find();
    } catch (e) {
        return e;
    } finally {
        // Clean the data to encapsulate-out the Mongo datatypes.
        if (resultCursor) {
            resultObjs = turnIDsToStrings(await resultCursor.toArray());
            return resultObjs;
        } else {
            return null;
        }
    }
}

export async function createNewUser() { }

// helper function to turn all the ids in the given
// object from ObjectIds into strings.
// if item is undefined or null, return null.
function turnIDsToStrings(item) {
    let result;
    if (item) {
        if (Array.isArray(item)) {
            result = item.map((doc) => {
                return turnIDsToStrings(doc);
            });
        } else if (ObjectId.isValid(item._id)) {
            result = structuredClone(item)
            result._id = item._id.toString();
        }
    } else {
        //set it now so that if it is underfined or null, null is returned.
        result = null;
    }
    return result;
}

// let a = [{ _id: new ObjectId() }, { _id: new ObjectId() }];
// console.log(a);
// console.log(turnIDsToStrings(a))