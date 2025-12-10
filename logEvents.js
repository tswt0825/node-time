//imports
import { format } from "date-fns";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";
import { promises as fsPromises } from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//Creates a log if it doesn't exist, and fills it with id, date, and message
const logEvents = async (message) => {
    const dateTime = `${format(new Date(), "ddMMyyyy\tHH:mm:ss")}`;
    const theLog = `${uuid()}\t${dateTime}\t${message}\n`;
    console.log(theLog);

    try {
        if (!fs.existsSync(path.join(__dirname, "logs"))) {
            await fsPromises.mkdir(path.join(__dirname, "logs"));
        }
        await fsPromises.appendFile(
            path.join(__dirname, "logs", "eventLog.txt"),
            theLog
        );
    } catch (err) {
        console.error(err);
    }
};

export default logEvents;
