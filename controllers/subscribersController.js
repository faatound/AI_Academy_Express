const Subscriber = require("../models/subscriber");

exports.getAllSubscribers = (req, res, next) => {
  Subscriber.find({})
    .exec()
    .then(subscribers => {
      res.render("subscribers/index", {
        subscribers
      });
    })
    .catch(error => {
      console.log(`Erreur lors de la récupération des abonnés: ${error.message}`);
      next(error);
    });
};

exports.getSubscriptionPage = (req, res) => {
  res.render("subscribers/new");
};

exports.saveSubscriber = (req, res) => {
  const newSubscriber = new Subscriber({
    name: req.body.name,
    email: req.body.email,
    zipCode: req.body.zipCode
  });

  newSubscriber.save()
    .then(result => {
      res.render("subscribers/thanks");
    })
    .catch(error => {
      console.log(`Erreur lors de l'enregistrement : ${error.message}`);
      res.status(500).send("Erreur lors de l'enregistrement.");
    });
};

exports.show = (req, res, next) => {
  const subscriberId = req.params.id;

  Subscriber.findById(subscriberId)
    .then(subscriber => {
      if (subscriber) {
        res.render("subscribers/show", {
          subscriber
        });
      } else {
        res.status(404).send("Abonné non trouvé.");
      }
    })
    .catch(error => {
      console.log(`Erreur lors de la récupération d'un abonné par ID: ${error.message}`);
      next(error);
    });
};


exports.delete = (req, res) => {
  const subscriberId = req.params.id;

  Subscriber.findByIdAndDelete(subscriberId)
    .then(() => {
      req.session.message = {
        type: "success",
        content: "Abonné supprimé avec succès."
      };
      res.redirect("/subscribers");
    })
    .catch(error => {
      console.error("Erreur lors de la suppression :", error);
      req.session.message = {
        type: "error",
        content: "Erreur lors de la suppression de l'abonné."
      };
      res.redirect("/subscribers");
    });
};

exports.editForm = async (req, res) => {
    try {
      const subscriber = await Subscriber.findById(req.params.id);
      if (!subscriber) {
        return res.status(404).send("Abonné non trouvé");
      }
      res.render("edit_subscriber", {
        pageTitle: "Modifier l'abonné",
        subscriber
      });
    } catch (error) {
      res.status(500).send("Erreur serveur");
    }
  };
  
  // Traitement de la modification
  exports.updateSubscriber = async (req, res) => {
    try {
      const { name, email, zipCode } = req.body;
      await Subscriber.findByIdAndUpdate(req.params.id, { name, email, zipCode });
      res.redirect("/subscribers");
    } catch (error) {
      res.status(500).send("Erreur lors de la mise à jour");
    }
  };

  exports.searchSubscribers = (req, res) => {
    const searchQuery = req.query.search || '';
  
    // Utilisation de Mongoose pour effectuer une recherche dans la base de données
    Subscriber.find({
      $or: [
        { name: { $regex: searchQuery, $options: 'i' } },  // Recherche insensible à la casse sur le nom
        { zipCode: { $regex: searchQuery, $options: 'i' } }  // Recherche insensible à la casse sur le code postal
      ]
    })
      .then(subscribers => {
        res.render('subscribers', {
          pageTitle: 'Liste des abonnés',
          subscribers: subscribers
        });
      })
      .catch(err => {
        console.error('Erreur lors de la recherche des abonnés:', err);
        res.status(500).send('Erreur serveur');
      });
  };
  