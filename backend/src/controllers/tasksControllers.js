import Task from "../models/task.js"

export const getAllTasks = async (req, res) => {
    try{
        const result = await Task.aggregate([
            {
                $facet: {
                    product: [{$sort: {createdAt: -1}}],
                    activeCount: [{$match: {status: 'active'}}, {$count: 'count'}],
                    completeCount: [{$match: {status: 'complete'}}, {$count: 'count'}],
                }
            }
        ])

        const product = result[0].product;
        const activeCount = result[0].activeCount[0]?.count || 0;
        const completeCount = result[0].completeCount[0]?.count || 0;

        res.status(200).json({product, activeCount, completeCount});
    }
    catch(error){
        console.error("Lỗi gọi getAllTask", error);
        res.status(500).json({message: "Lỗi hệ thống"})
    }
}

export const postTasks = async (req, res) => {
    try{
        const {title} = req.body;
        const task = await Task({title});

        const newTask = await task.save();
        res.status(201).json(newTask);
    }
    catch(error){
        console.error("Lỗi gọi postTask", error);
        res.status(500).json({message: "Lỗi hệ thống"})
    }
}

export const putTasks = async (req, res) => {
    try{
        const {title, status, completedAt} = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                status,
                completedAt
            },
            {new: true}
        );

        if (!updatedTask) {
            return res.status(404).json({message: "Task không tồn tại"})
        }

        res.status(200).json(updatedTask);
    }
    catch(error){
        console.error("Lỗi gọi putTask", error);
        res.status(500).json({message: "Lỗi hệ thống"})
    }
}

export const deleteTask = async (req, res) => {
    try{
        const deletedTask = await Task.findByIdAndDelete(
            req.params.id,
        );

        if (!deletedTask) {
            return res.status(404).json({message: "Task không tồn tại"})
        }

        res.status(200).json(deletedTask);
    }
    catch(error){
        console.error("Lỗi gọi deleteTask", error);
        res.status(500).json({message: "Lỗi hệ thống"})
    }
}