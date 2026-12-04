import axios from 'axios';
import React, { useEffect, useState } from "react";

import Modal from "./Modal.jsx";
import UpdateTaskComponent from "./UpdateTaskComponent.jsx";
import DeleteTaskComponent from "./DeleteTaskComponent.jsx";
import ViewTaskComponent from "./ViewTaskComponent.jsx";
import { socket } from '../socket.js';
import { BACKEND_API_URL } from '../../config.js';

const TaskContent = () => {
    // To get task data from backend
    const [isConnected, setIsConnected] = useState(socket.connected);
    const [tasks, setTasks] = useState([]);
    const [modalSwitch, setModalSwitch] = useState(false);
    const [modalData, setModalData] = useState(null);

    useEffect(() => {

        function onConnect() {
            setIsConnected(true);
        };

        function onDisconnect() {
            setIsConnected(false);
        };

        function onSetTasks(tasks) {
            // console.log("Tasks via socket: ", tasks);
            setTasks(tasks);
        };

        socket.connect();
        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);
        socket.on('send-task', onSetTasks);

        // axios
        //     .get('${BACKEND_API_URL}/api/tasks')
        //     .then((response) => {
        //          console.log("Tasks via REST: ", response);
        //     });

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('send-task', onSetTasks);
            socket.disconnect();
        };
    }, []);

    return (
        <>
            <Modal modalSwitch={modalSwitch} setModalSwitch={setModalSwitch} modalData={modalData} setModalData={setModalData} />

            {/* Table of Tasks */}
            <div className='turbo-borders px-5 py-3 min-h-150 bg-flowhite/25 backdrop-blur-sm shadow-md/20 flex flex-col grow gap-5 overflow-auto'>
                <h1 className="h1">Tasks.</h1>
                <table className='table-auto'>
                    <thead>
                        <tr className='border-b border-gray-400'>
                            <th className='head-cell-padding text-left'>S.No.</th>
                            <th className='head-cell-padding text-left'>Title</th>
                            <th className='head-cell-padding text-left'>Short Description</th>
                            <th className='head-cell-padding text-left'>Status</th>
                            <th className='head-cell-padding text-left'>Upload Date</th>
                            <th className='head-cell-padding text-left'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                    {tasks.map((task, index) => (
                        <tr key={task._id} className='border-y border-gray-400'>
                            <td className='body-cell-padding'>{ index+1 }</td>
                            <td className='body-cell-padding'>{ task.title.length < 30 ? task.title : task.title.slice(0,29)+'...' }</td>
                            <td className='body-cell-padding'>{ task.description.length < 30 ? task.description : task.description.slice(0,29)+'...' }</td>
                            <td className='body-cell-padding'>{ task.status }</td>
                            <td className='body-cell-padding'>{ task.uploadDate.slice(0,10) }</td>
                            <td className='body-cell-padding flex gap-1'>
                                <ViewTaskComponent taskObject={task} setModalSwitch={setModalSwitch} setModalData={setModalData}/>
                                <UpdateTaskComponent taskObject={task} setModalSwitch={setModalSwitch} setModalData={setModalData} />
                                <DeleteTaskComponent taskId={task._id} taskTitle={task.title} setModalSwitch={setModalSwitch} setModalData={setModalData} />
                            </td>
                        </tr>
                        )
                    )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TaskContent;