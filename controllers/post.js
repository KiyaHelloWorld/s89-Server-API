const Post = require("../models/Post");
const { errorHandler } = require("../auth")

module.exports.createPost = (req, res) => {
	const newPost = new Post({
		title: req.body.title,
		content: req.body.content, 
		author: req.body.author,
		information: req.body.information,
	});

	return newPost
		.save()
		.then(post => res.status(201).send(post))
		.catch(err => errorHandler(err, req, res));
};

module.exports.getAllPosts = (req, res) => {
	return Post.find({})
	.then(posts => {
		return res.status(200).send(posts);
	})
	.catch(err => errorHandler(err, req, res))
};

module.exports.getPost = (req, res) => {
	return Post.findById(req.params.id)
	.then(post => {
		if (!post) {
			return res.status(404).send({
				message: "Post not found"
			});
		}
		return res.status(200).send(post);
	})
	.catch(err => errorHandler(err, req, res));
};

module.exports.updatePost = (req, res) => {
	return Post.findById(req.params.id)
		.then(post => {
			if (!post) {
				return res.status(404).send({
					message: "Post not found"
				});
			}

			post.title = req.body.title || post.title;
			post.content = req.body.content || post.content;
			post.author = req.body.author || post.author;
			post.information = req.body.information || post.information;

			return post
				.save()
				.then(updatedPost => res.status(200).send(updatedPost));
		})
		.catch(err => errorHandler(err, req, res));
};

module.exports.deletePost = (req, res) => {
	return Post.findById(req.params.id)
		.then(post => {
			if (!post) {
				return res.status(404).send({
					message: "Post not found"
				});
			}

			return post
				.deleteOne()
				.then(() => res.status(200).send({
					message: "Post deleted successfully"
				}));
		})
		.catch(err => errorHandler(err, req, res));
};