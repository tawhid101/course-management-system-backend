const Course = require('../models/Course')

// @desc    Create a new course
// @route   POST /api/courses
// @access  Private
const createCourse = async (req, res) => {
	const {
		title,
		description,
		price,
		duration,
		category,
		instructorName,
		courseImage,
	} = req.body

	const course = new Course({
		title,
		description,
		price,
		duration,
		category,
		instructorName,
		courseImage,
		user: req.user._id,
	})

	const createdCourse = await course.save()
	res.status(201).json(createdCourse)
}

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getAllCourses = async (req, res) => {
	const courses = await Course.find({})
	res.json(courses)
}

// @desc    Get single course by ID
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = async (req, res) => {
	const course = await Course.findById(req.params.id)

	if (course) {
		res.json(course)
	} else {
		res.status(404).json({ message: 'Course not found' })
	}
}

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private
const updateCourse = async (req, res) => {
	const {
		title,
		description,
		price,
		duration,
		category,
		instructorName,
		courseImage,
	} = req.body

	const course = await Course.findById(req.params.id)

	if (course) {
		if (course.user.toString() !== req.user._id.toString()) {
			return res.status(401).json({ message: 'Not authorized' })
		}

		course.title = title
		course.description = description
		course.price = price
		course.duration = duration
		course.category = category
		course.instructorName = instructorName
		course.courseImage = courseImage

		const updatedCourse = await course.save()
		res.json(updatedCourse)
	} else {
		res.status(404).json({ message: 'Course not found' })
	}
}

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private
const deleteCourse = async (req, res) => {
	const course = await Course.findById(req.params.id)

	if (course) {
		if (course.user.toString() !== req.user._id.toString()) {
			return res.status(401).json({ message: 'Not authorized' })
		}

		await course.deleteOne()
		res.json({ message: 'Course removed' })
	} else {
		res.status(404).json({ message: 'Course not found' })
	}
}

module.exports = {
	createCourse,
	getAllCourses,
	getCourseById,
	updateCourse,
	deleteCourse,
}
