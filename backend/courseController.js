const Course = require('./courseModel');

const getCourses = async (req, res) => {
    try{
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch(error) {
        res.status(500).json({message : error.message});
    }
};

const createCourse = async (req, res) => {
    const {courseCode, courseName, category, duration} = req.body;

    if(!courseCode || !courseName || !category || !duration) {
        return
            res.status(400).json({message: 'All fields are required'});
    } 
    try{
        const courseExists = await Course.findOne({courseCode});
        if(courseExists){
            return
            res.status(400).json({message: 'Course with this code already exists'});
        }
        const course=await Course.create({courseCode, courseName, category, duration});
        res.status(201).json(course);
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};

const updateCourse = async (req, res) => {
    try{
        const course=await Course.findByIdAndUpdate(req.params.id);
        if(!course){
            return
            res.status(404).json({message: 'Course not found'});
        }

        const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const deleteCourse = async (req, res) => {
    try{
        const course = await Course.findByIdAndDelete(req.params.id);
        if(!course){
            return
            res.status(404).json({message: 'Course not found'});
        }
        res.status(200).json({message: 'Course deleted successfully'});
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
};

module.exports = {getCourses, createCourse, updateCourse, deleteCourse};