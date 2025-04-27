const courses = [
    {
    title: "Introduction à l'IA",
    description: "Découvrez les fondamentaux de l'intelligence artificielle.",
    price: 199,
    level: "Débutant"
    },
    {
    title: "Machine Learning Fondamental",
    description: "Apprenez les principes du machine learning et les algorithmes de base.",
    price: 299,
    level: "Intermédiaire"
    },
    {
    title: "Deep Learning Avancé",
    description: "Maîtrisez les réseaux de neurones profonds et leurs applications.",
    price: 399,
    level: "Avancé"
    }
    ];
    exports.faq = (req, res) => {
        res.render('faq', { pageTitle: 'FAQ' });
      };      
      exports.index = (req, res) => {
        res.render("index", {
          pageTitle: "Accueil"
        });
      };
      
      exports.about = (req, res) => { 
        res.render("about", {
          pageTitle: "À propos"
        });
      };
      
    exports.courses = (req, res) => {
        const { level, maxPrice } = req.query;
      
        let filteredCourses = courses;
      
        if (level) {
          filteredCourses = filteredCourses.filter(course => course.level === level);
        }
      
        if (maxPrice) {
          filteredCourses = filteredCourses.filter(course => course.price <= parseFloat(maxPrice));
        }
      
        // Ajout de filters dans les données envoyées à la vue
        res.render("courses", {
          pageTitle: "Nos Cours",
          courses: filteredCourses,
          filters: { level, maxPrice } // Nous passons 'filters' à la vue ici
        });
      };
      
    // exports.courses = (req, res) => {
    // res.render("courses", {
    // pageTitle: "Nos Cours",
    // courses: courses
    // });
    // };
  
   
   
    exports.contact = (req, res) => {
      res.render("contact", {
        pageTitle: "Contact",
        errors: [],         // Ajouté
        formData: {}        // Ajouté
      });
    };
    
   
    // exports.contactPost = (req, res) => {
    //     console.log("FORMULAIRE REÇU !");
    //     console.log(req.body);
    //     res.render("thanks", {
    //       pageTitle: "Merci",
    //       formData: req.body
    //     });
    //   };
      
    exports.contactPost = (req, res) => {
        const { name, email, course, message } = req.body;
        const errors = [];
      
        // Validation simple
        if (!name || name.trim() === "") {
          errors.push("Le nom est requis.");
        }
      
        if (!email || email.trim() === "") {
          errors.push("L'email est requis.");
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
          errors.push("L'email n'est pas valide.");
        }
      
        // On peut ajouter d'autres validations si besoin
        if (message && message.length > 1000) {
          errors.push("Le message est trop long (max 1000 caractères).");
        }
      
        if (errors.length > 0) {
          // Stocke les erreurs dans la session pour affichage
          req.session.message = {
            type: "error",
            content: errors
          };
      
          // Re-render le formulaire avec les données déjà remplies
          return res.render("contact", {
            pageTitle: "Contact",
            formData: req.body,
            errors
          });
        }
      
        // Si pas d'erreurs, on continue
        req.session.message = {
          type: "success",
          content: "Message envoyé avec succès !"
        };
      
        res.render("thanks", {
          pageTitle: "Merci",
          formData: req.body
        });
      };
      