(function($){
	"use strict";

	// Header Sticky
	$(window).on('scroll',function() {
		if ($(this).scrollTop() > 35){  
			$('.navbar-area').addClass("sticky");
		}
		else{
			$('.navbar-area').removeClass("sticky");
		}
	});

	 // Banner slides
	 $('.slider-courser').owlCarousel({
		nav: true,
		loop: true,
		dots: false,
		margin: 0,
		autoplay: true,
		autoplayHoverPause: true,
		autoplayTimeout:3000,
		smartSpeed:1000,
		navText: [
			"<i class='bx bx-left-arrow-alt'></i>",
			"<i class='bx bx-right-arrow-alt'></i>"
		],
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 1
			},
			768: {
				items: 1
			},
			992: {
				items: 1
			},
			1200: {
				items: 1
			}
		}
	});



	      $(document).ready(function() {
         $(".instructors-car").owlCarousel({
            items: 2,
            loop: true,
            autoplay: true,
			margin:15,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            animateOut: 'animate__slideOutUp',
            animateIn: 'animate__slideInUp',
            nav: false,
            dots: false,
            navText: ["↑", "↓"]
         });
      });

	 // Courses slides
	//  $('.courses-courser').owlCarousel({
	// 	nav: false,
	// 	loop: true,
	// 	dots: true,
	// 	margin: 30,
	// 	autoplay: false,
	// 	autoplayHoverPause: true,
	// 	responsive: {
	// 		0: {
	// 			items: 1
	// 		},
	// 		576: {
	// 			items: 2
	// 		},
	// 		768: {
	// 			items: 2
	// 		},
	// 		992: {
	// 			items: 3
	// 		},
	// 		1200: {
	// 			items: 3
	// 		}
	// 	}
	// });
	
	// events  slides
	 $('.event-courser').owlCarousel({
		nav: false,
		loop: true,
		dots: false,
		margin: 30,
		autoplay: true,
		autoplayHoverPause: true,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 2
			},
			768: {
				items: 2
			},
			992: {
				items: 3
			},
			1200: {
				items: 4
			}
		}
	});
	// award  slides
	 $('.award-courser').owlCarousel({
		nav: false,
		loop: true,
		dots: false,
		margin: 30,
		autoplay: true,
		autoplayHoverPause: true,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 2
			},
			768: {
				items: 2
			},
			992: {
				items: 3
			},
			1200: {
				items: 4
			}
		}
	});

	$('.invitation-courser').owlCarousel({
		nav: false,
		loop: true,
		dots: true,
		margin: 30,
		autoplay: true,
		autoplayHoverPause: true,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 1
			},
			768: {
				items: 1
			},
			992: {
				items: 1
			},
			1200: {
				items: 1
			}
		}
	});
	
	//event-slides-end
	

	 // Campus slides
	 $('.campus-slider').owlCarousel({
		nav: false,
		loop: true,
		dots: false,
		center: true,
		margin: 20,
		autoHeight:true,
		autoplay: true,
		autoplayHoverPause: true,
		smartSpeed:1000,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 1
			},
			768: {
				items: 1
			},
			992: {
				items: 2
			},
			1200: {
				items: 2

			}
		}
	});

	// Event Slides
	$('.slider-event').owlCarousel({
		loop: true,
		nav: true,
		dots: false,
		autoplayHoverPause: true,
		autoplay: true,
		margin: 30,
		items: 3,
		navText: [
			"<i class='bx bx-chevron-left'></i>",
			"<i class='bx bx-chevron-right'></i>"
		],
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 1
			},
			768: {
				items: 2
			},
			992: {
				items: 2
			},
			1200: {
				items: 3

			}
		}
	});

	// About Content Slides
	$('.about-content-courser').owlCarousel({
		loop: true,
		nav: false,
		dots: false,
		autoplayHoverPause: true,
		autoplay: true,
		margin: 30,
		items: 3,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 2
			},
			768: {
				items: 2
			},
			992: {
				items: 3
			},
			1200: {
				items: 3

			}
		}
	});

	// Courses Homepage Slides
	$('.colleges-slide').owlCarousel({
		loop: true,
		nav: false,
		dots: false,
		dotsData: true,
		autoplayHoverPause: true,
		autoplayTimeout:3000,
		autoplay: true,
		margin: 30,
		items: 3,
		responsive: {
			0: {
				items: 1
			},
			576: {
				items: 2
			},
			768: {
				items: 2
			},
			992: {
				items: 3
			},
			1200: {
				items: 3

			}
		}
	});

	

	// Popup Video
	$('.popup-youtube').magnificPopup({
		disableOn: 320,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,
		fixedContentPos: false
	});
	
	// Testimonial Slides
	$('.lgun-testimonial-navigator').owlCarousel({
		loop: true,
		nav: true,
		dots: false,
		autoplayHoverPause: true,
		autoplay: true,
		items: 1,
		navText: [
			"<i class='bx bx-left-arrow-alt'></i>",
			"<i class='bx bx-right-arrow-alt'></i>"
		]
	});

	// Animation 
	AOS.init({
		once: true,
		duration: 2000,
	});

	// Faq section 
	const faqItems = document.querySelectorAll('.faq-item');

	faqItems.forEach(item => {
	  const question = item.querySelector('.faq-question');
	  const answer = item.nextElementSibling;
	  const icon = item.querySelector('i');
	
	  item.addEventListener('click', () => {
		faqItems.forEach(otherItem => {
		  if (otherItem !== item) {
			const otherAnswer = otherItem.nextElementSibling;
			const otherIcon = otherItem.querySelector('i');
	
			otherAnswer.classList.remove('active');
			otherIcon.classList.remove('active');
			otherAnswer.style.maxHeight = "0";
		  }
		});
	
		answer.classList.toggle('active');
		icon.classList.toggle('active');
		if (answer.classList.contains('active')) {
		  answer.style.maxHeight = answer.scrollHeight + "px";
		} else {
		  answer.style.maxHeight = "0";
		}
	  });
	});

	document.addEventListener("DOMContentLoaded", function () {

		const newsModal = document.getElementById("newsPreviewModal");
		const previewContent = document.getElementById("newsPreviewContent");
		const previewTitle = document.getElementById("newsPreviewTitle");

		if (!newsModal || !previewContent || !previewTitle) return;


		// Get YouTube video ID
		function getYoutubeId(url) {

			try {

				const link = new URL(url);
				const host = link.hostname.replace(/^www\./, "");

				if (host === "youtu.be") {
					return link.pathname.split("/").filter(Boolean)[0] || "";
				}

				if (host === "youtube.com" || host === "m.youtube.com" ||
					host === "youtube-nocookie.com") {

					if (link.searchParams.get("v")) {
						return link.searchParams.get("v");
					}

					const match = link.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);

					return match ? match[1] : "";
				}

			} catch (error) {
				return "";
			}

			return "";
		}


		// Load news thumbnails
		document.querySelectorAll(".news-image-btn").forEach(function (button) {

			const url = button.dataset.media;
			const image = button.querySelector(".news-thumbnail");

			if (!url || !image) return;

			const videoId = getYoutubeId(url);

			if (videoId) {
				image.src = "https://img.youtube.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
			} else {
				image.src = url;
			}

			image.onerror = function () {
				image.onerror = null;
				image.src = "assets/images/no-image.jpg";
			};

		});


		// Open news preview
		newsModal.addEventListener("show.bs.modal", function (event) {

			const button = event.relatedTarget;

			if (!button) return;

			const url = button.dataset.media;
			const title = button.dataset.title || "University News";

			previewTitle.textContent = title;
			previewContent.replaceChildren();

			if (!url) return;

			const videoId = getYoutubeId(url);

			// YouTube video
			if (videoId) {

				const iframe = document.createElement("iframe");

				iframe.className = "news-preview-video";
				iframe.src = "https://www.youtube-nocookie.com/embed/" +
					encodeURIComponent(videoId) + "?autoplay=1&rel=0";

				iframe.title = title;
				iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
				iframe.allowFullscreen = true;

				previewContent.appendChild(iframe);

			}

			// Direct MP4 video
			else if (/\.(mp4|webm|ogg)(?:$|[?#])/i.test(url)) {

				const video = document.createElement("video");

				video.className = "news-preview-video";
				video.src = url;
				video.controls = true;
				video.autoplay = true;
				video.playsInline = true;

				previewContent.appendChild(video);

			}

			// Image preview
			else {

				const image = document.createElement("img");

				image.className = "news-preview-image";
				image.src = url;
				image.alt = title;

				image.onerror = function () {
					previewContent.textContent = "Unable to load this news image.";
				};

				previewContent.appendChild(image);

			}

		});


		// Stop video when modal closes
		newsModal.addEventListener("hidden.bs.modal", function () {

			previewContent.replaceChildren();

		});

	});

	// Preloader
	$(window).on('load', function () {
		$('#preloader').delay(350).fadeOut('slow'); // fade out the preloader background
		$('body').delay(350).css({ 'overflow': 'visible' }); // show the body content
	});

	// Go to Top
	$(function(){
		
		// Scroll Event
		$(window).on('scroll', function(){
			var scrolled = $(window).scrollTop();
			if (scrolled > 600) $('.go-top').addClass('active');
			if (scrolled < 600) $('.go-top').removeClass('active');
		});  

		// Click Event
		$('.go-top').on('click', function() {
			$("html, body").animate({ scrollTop: "0" },  500);
		});
	});

}(jQuery));