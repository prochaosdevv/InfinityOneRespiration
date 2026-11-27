import type { ContentBlocksData } from './types'

// Greek translations for the CapnoGO content blocks (components/capnogo-content-blocks.tsx).
// Where text overlaps with data/slideTranslations/el.tsx (ids 8, 9, 10, 29, 31, 32, 33, 34),
// the existing translations are reused/adapted for consistency.
const el: Partial<ContentBlocksData> = {
  'the-capnogo': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-black">Το CapnoGO™</h2>
        <p className="text-sm font-semibold text-gray-500 mt-1">Εκκρεμεί δίπλωμα ευρεσιτεχνίας</p>
      </div>
      <p>
        <strong className="text-gray-900">Το CapnoGO™</strong> είναι μια συσκευή ευεξίας για τη
        διδασκαλία, την εκμάθηση, την καθοδήγηση και την εξερεύνηση της αναπνευστικής
        συμπεριφοράς από αναπνευστική και συμπεριφορική οπτική.
      </p>
      <p>
        Το CapnoGO συνδυάζει την αναπνευστική φυσιολογία, την τεχνολογία CO₂ και την επιστήμη
        της συμπεριφοράς για να βοηθήσει τους χρήστες να μάθουν αναπνευστικές συμπεριφορές και
        συνήθειες που βελτιστοποιούν την αναπνοή και την απόδοση.
      </p>
      <p>
        <strong className="text-gray-900">Το CapnoGO</strong> είναι τεχνολογία για την
        αναγνώριση, την τροποποίηση, την αποσύνδεση και την εκμάθηση αναπνευστικών συνηθειών
        που επηρεάζουν άμεσα τη ρύθμιση του διοξειδίου του άνθρακα (CO₂)· δηλαδή, το{' '}
        <strong className="italic text-gray-900">CapnoLearning®</strong>.
      </p>
      <p>
        <strong className="text-gray-900">Το CapnoGO</strong> είναι ένα ηλεκτρονικό ακουστικό
        ευεξίας που, μαζί με τον CapnoSensor™, το CapnoSoftware™ και το CapnoDatabase™, παρέχει
        ανατροφοδότηση σε πραγματικό χρόνο για την εκμάθηση αυτορρύθμισης του CO₂ και τη
        βελτιστοποίηση της αναπνοής.
      </p>
      <p>
        Το <strong className="italic text-gray-900">CapnoGO™</strong> κάνει πολύ περισσότερα
        από το να παρέχει απλώς ενδιαφέρουσες και σημαντικές πληροφορίες για την αναπνοή σας·
        προσφέρει συμπεριφορικές λύσεις σε πραγματικό χρόνο για τη βελτιστοποίηση της αναπνοής.
      </p>
    </div>
  ),

  applications: (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Εφαρμογές</h2>
      <p>
        <strong className="italic text-gray-900">Το CapnoGO μπορεί να βοηθήσει οποιονδήποτε</strong>{' '}
        έχει σοβαρό ενδιαφέρον για την επιστήμη της αναπνοής από αναπνευστική και σχετική με την
        απόδοση οπτική, τόσο επαγγελματίες όσο και προσωπικούς χρήστες. Το CapnoGO™ έχει
        σχεδιαστεί για να βοηθά ανθρώπους με ελλείμματα και συμπτώματα από συμπεριφορικά
        διαταραγμένη αναπνοή να μάθουν αναπνευστικές συνήθειες που βελτιώνουν την υγεία και
        βελτιστοποιούν την απόδοση.
      </p>
      <p>
        <strong className="italic text-gray-900">Οι επαγγελματικές εφαρμογές του CapnoGO</strong>,
        όπου οι επαγγελματίες συμβουλεύουν πελάτες, είναι σχετικές με προπονητές αθλητισμού,
        εταιρικούς εκπαιδευτές, συμβούλους, διασώστες πρώτων βοηθειών, προπονητές fitness,
        εκπαιδευτικούς υγείας, επαγγελματίες υγείας, παρόχους κοινωνικών υπηρεσιών, επαγγελματίες
        ψυχικής υγείας, συμβούλους απόδοσης, προσωπικούς προπονητές, ειδικούς αυτοβοήθειας (π.χ.
        γιόγκα, διαλογισμός) και εκπαιδευτικούς.
      </p>
      <p>
        <strong className="italic text-gray-900">Οι προσωπικές εφαρμογές του CapnoGO</strong>,
        όπου οι χρήστες εξερευνούν τη δική τους αναπνοή, είναι σχετικές με οποιονδήποτε
        ενδιαφέρεται να αναγνωρίσει και να μάθει για αναπνευστικές συμπεριφορές, συνήθειες και
        μοτίβα που επηρεάζουν την προσωπική υγεία και απόδοση, συμπεριλαμβανομένων συγκεκριμένων
        ελλειμμάτων και συμπτωμάτων (π.χ. έλλειμμα προσοχής κατά τη διάρκεια εξετάσεων).
      </p>
    </div>
  ),

  'capnosystems-overview': (
    <div className="space-y-4 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSystem™</h2>
      <p>
        Το <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong> είναι συστήματα
        εκμάθησης αναπνοής. Αποτελούνται από ένα CapnoHeadset™, έναν CapnoSensor™, το
        CapnoSoftware™ και το CapnoDatabase™, τα οποία μαζί παρέχουν στους χρήστες ολοκληρωμένα
        προγράμματα σπουδών CapnoLearning για την εκμάθηση αυτορρύθμισης του CO₂ με στόχο τη
        βελτιστοποίηση της αναπνοής και της απόδοσης.
      </p>
      <p>
        Το <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset</strong>, μαζί με τον
        ηλεκτρονικό <strong className="text-[rgb(77,0,77)]">CapnoSensor</strong>,{' '}
        <span className="text-red-600">παρέχει</span> καινοτόμο, πρωτοποριακή τεχνολογία
        (εκκρεμεί δίπλωμα ευρεσιτεχνίας) που φοριέται οπουδήποτε, οποτεδήποτε, για την
        εκμάθηση της αναπνευστικής αυτορρύθμισης, συμπεριλαμβανομένης της παρατήρησης CO₂, της
        βιοανάδρασης και της καταγραφής δεδομένων (π.χ. κατά τη διάρκεια αθλητικής
        δραστηριότητας).
      </p>
      <p>
        Το <strong className="italic text-[rgb(77,0,77)]">CapnoSoftware</strong> είναι αρθρωτό.
        Αποτελείται από 10 συγκεκριμένες ενότητες εφαρμογών, τα CapnoModules™, για χρήση σε
        υπολογιστές PC και Apple, tablet και κινητά τηλέφωνα. Οι χρήστες μπορούν να
        διαμορφώσουν ή να προσαρμόσουν μοναδικά CapnoSystem σύμφωνα με τις απαιτήσεις τους ή να
        αγοράσουν τα προτεινόμενα Systems:{' '}
        <strong className="italic text-[rgb(77,0,77)]">Basic</strong> (προσωπικοί χρήστες),{' '}
        <strong className="italic text-[rgb(77,0,77)]">E-Sports</strong> (gamers),{' '}
        <strong className="italic text-[rgb(77,0,77)]">Advanced</strong> (ανεξάρτητοι
        επαγγελματίες), Professional (επιχειρήσεις) και{' '}
        <strong className="italic text-[rgb(77,0,77)]">Group</strong> (συντονιστές
        εργαστηρίων).
      </p>
      <p>
        Το <strong className="text-gray-900">CapnoDatabase™</strong>, με τις δύο ενότητές του
        βασισμένες σε cloud, αποτελείται από δύο εφαρμογές ανάλυσης δεδομένων συμβατές με HIPAA
        (τις ενότητες Reports και Management) για τη δημιουργία, την επεξεργασία και τη
        διαχείριση αναφορών για την αναπνοή και τη σχετική φυσιολογία.
      </p>
    </div>
  ),

  headset: (
    <div className="space-y-4 text-gray-600 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoHeadset™</h2>
      <p>
        Το <strong className="italic text-[rgb(77,0,77)]">CapnoHeadset™</strong> φαίνεται
        εντυπωσιακό. Είναι μια συσκευή εκμάθησης για βελτίωση της απόδοσης που φαίνεται και
        λειτουργεί ανάλογα. Είναι ελαφρύ (28 γρ.) και άνετο. Εφαρμόζει στα αυτιά και περνά γύρω
        από το πίσω μέρος του κεφαλιού.
      </p>
      <p>
        Συνδέεται με τον εύκολα αποσπώμενο{' '}
        <strong className="italic text-[rgb(77,0,77)]">CapnoSensor™</strong> (έναν
        μικρο-αισθητήρα CO₂ με μικροηλεκτρονική) που στερεώνεται άνετα στη μύτη. Οι δύο μαζί
        μεταδίδουν δεδομένα σε πραγματικό χρόνο για άμεση προβολή και ανάλυση σε υπολογιστές,
        tablet και κινητά τηλέφωνα, και επίσης συλλέγουν και αποθηκεύουν δεδομένα ανεξάρτητα
        από εξωτερικές συσκευές για μεταγενέστερη μεταφόρτωση. Αυτός ο CapnoSensor™ συνδέεται
        στο CapnoHeadset™ με ένα στενό, εύκαμπτο και ελαφρώς διάφανο επίπεδο καλώδιο μέσω
        μαγνήτη και αντικαθίσταται σε δευτερόλεπτα, όταν χρειάζεται ή είναι επιθυμητό.
      </p>
      <p>
        Δεν υπάρχουν αναλώσιμα (π.χ. κάνουλες), αν και μπορείτε να αντικαταστήσετε τον
        CapnoSensor™ για οποιονδήποτε λόγο ανά πάσα στιγμή, π.χ. για να τον αναθέσετε σε ένα
        συγκεκριμένο άτομο. Αυτός ο αισθητήρας δεν απαιτεί χειροκίνητη βαθμονόμηση μηδενός. Το
        νερό και τα σωματίδια δεν αποτελούν ποτέ πρόβλημα. Η βαθμονόμηση CO₂ δεν είναι
        απαραίτητη· αν έχετε αμφιβολίες, απλώς αντικαταστήστε τον CapnoSensor™.
      </p>
    </div>
  ),

  sensor: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSensor™</h2>
      <p className="text-gray-700 leading-relaxed mb-6">
        Ο CapnoSensor είναι ένας μικροαισθητήρας μίας χρήσης. Εάν το όργανό σας δεν είναι
        βαθμονομημένο ή το σήμα CO₂ δεν διαβάζεται σωστά, απορρίψτε τον αισθητήρα και
        αντικαταστήστε τον με έναν άλλο.
      </p>

      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Προσωπική χρήση</h4>
          <p className="text-sm text-gray-700">
            Μπορείτε να χρησιμοποιήσετε έναν αισθητήρα επ' αόριστον για προσωπική χρήση.
            Μπορείτε να καθαρίσετε τον αισθητήρα με 70% ισοπροπυλική αλκοόλη. Χρησιμοποιήστε
            ένα μπουκάλι ψεκασμού για αυτό. Ακολουθήστε τις οδηγίες που παρέχονται με τον
            CapnoSensor™.
          </p>
        </div>
        <div className="p-4 rounded-lg bg-purple-50">
          <h4 className="font-bold text-black mb-1">Επαγγελματική χρήση</h4>
          <p className="text-sm text-gray-700">
            Αναθέστε έναν CapnoSensor™ σε έναν πελάτη. Βεβαιωθείτε ότι κατανοούν πως προορίζεται
            μόνο για δική τους χρήση. Συμπεριλάβετε το κόστος στην αμοιβή σας ή χρεώστε το
            ξεχωριστά. Δώστε τον ή πουλήστε τον στον πελάτη σας. Γράψτε το όνομά του στη
            σακούλα που παρέχεται με τον CapnoSensor™. Μπορείτε να τον χρησιμοποιείτε επ'
            αόριστον με τον ίδιο πελάτη. ΜΗΝ χρησιμοποιείτε τον ίδιο CapnoSensor™ με πολλαπλούς
            πελάτες.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-6">
        Μπορείτε να αγοράσετε πακέτα πέντε CapnoSensor™ για 295,00 $.
      </p>
    </div>
  ),

  software: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoSoftware™</h2>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          Το <strong className="text-gray-900">CapnoSoftware™</strong> λειτουργεί σε
          υπολογιστές PC και Apple. Η ενότητα App λειτουργεί σε κινητά τηλέφωνα (Android και
          iPhone) και tablet (συμπεριλαμβανομένου του iPad).
        </p>
        <p>
          Όπως περιγράφεται αλλού, το CapnoSoftware είναι αρθρωτό. Αποτελείται από{' '}
          <strong className="italic text-[rgb(77,0,77)]">Ενότητες</strong> εφαρμογών λογισμικού
          που συνθέτουν το σύστημα εκμάθησης αναπνοής, το{' '}
          <strong className="italic text-[rgb(77,0,77)]">CapnoSystem</strong>, το οποίο ο
          χρήστης μπορεί να προσαρμόσει ή να αγοράσει σε προτεινόμενες διαμορφώσεις ανάλογα με
          την προτίμησή του.
        </p>
        <p>
          Περιλαμβάνει πολλές οθόνες ανατροφοδότησης πραγματικού χρόνου για τη φυσιολογία της
          αναπνοής, συμπεριλαμβανομένου του ακατέργαστου PCO₂, γραφικών καπνογράμματος, CO₂
          τέλους εκπνοής (PetCO₂), αναπνευστικού ρυθμού, δείκτη καπνίας (δείκτη ελλείμματος
          CO₂), λαχανιάσματος, παύσεων αναπνοής και διακεκομμένων αναπνοών.
        </p>
        <p>
          <strong className="italic text-gray-900">
            Διαχειρίζεται έως και έξι ανεξάρτητες συσκευές CapnoHeadsets™ και HRV ταυτόχρονα
          </strong>{' '}
          για ομαδική εργασία (με την ενότητα Groupwork).{' '}
          <strong className="italic text-gray-900">
            Συνδέεται αυτόματα με φορητές συσκευές Bluetooth τρίτων για HRV, EMG και SpO₂,
          </strong>{' '}
          και στη συνέχεια εμφανίζει, ενσωματώνει και καταγράφει τα σήματά τους μαζί με τα
          ζωντανά και καταγεγραμμένα δεδομένα αναπνοής CapnoGO™.
        </p>
        <p>
          <strong className="text-gray-900">ΒΟΗΘΕΙΑ:</strong> Διαβάστε το βιβλίο{' '}
          <em>CapnoLearning: An Introductory Guide</em> (Litchfield &amp; Reamer 2023), δείτε
          τα πολλά βίντεο εκπαίδευσης που διατίθενται στο λογισμικό, μελετήστε το λεπτομερές
          εγχειρίδιο, ρωτήστε την ΤΝ μας για απαντήσεις σχετικά με τη λειτουργία και τα
          χαρακτηριστικά του λογισμικού, και εγγραφείτε στην υπηρεσία ζωντανής συμβουλευτικής
          μας για υποστήριξη λογισμικού.
        </p>
      </div>
    </div>
  ),

  database: (
    <div>
      <h2 className="text-3xl font-bold text-black mb-6 text-center">CapnoDatabase™</h2>
      <p className="text-gray-600 leading-relaxed mb-4">
        Το <strong className="text-gray-900">CapnoDatabase™</strong> αποτελείται από δύο
        ολοκληρωμένα, συμβατά με HIPAA συστήματα βάσης δεδομένων που βασίζονται σε cloud
        (αμοιβαία αποκλειόμενα):
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <p className="text-gray-900 font-bold mb-3">
            Τη βασική <span className="text-[rgb(77,0,77)]">ενότητα Report</span>, για:
          </p>
          <ul className="space-y-1 text-gray-600 leading-relaxed">
            <li>• προβολή αναφορών δεδομένων·</li>
            <li>• επεξεργασία αναφορών δεδομένων·</li>
            <li>• λήψη αναφορών· και</li>
            <li>• εκτύπωση αναφορών δεδομένων.</li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-900 font-bold mb-3">
            Την ολοκληρωμένη <span className="text-[rgb(77,0,77)]">ενότητα Management</span>,
            για:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-gray-600 leading-relaxed">
            <li>• δημιουργία, προβολή, λήψη, σύνθεση και εκτύπωση αναφορών·</li>
            <li>• διαχείριση και παρακολούθηση πολλαπλών Trainer και των Client τους·</li>
            <li>• παρακολούθηση πολλαπλών οργάνων και λεπτομερειών ενοικίασης·</li>
            <li>• αναφορές δεδομένων για ομαδική εργασία·</li>
            <li>• συμπλήρωση, αποθήκευση, μεταφόρτωση, λήψη και εκτύπωση φορμών συνεδρίας·</li>
            <li>• ανεξάρτητη σύνδεση CLIENT για πρόσβαση σε δεδομένα, αναφορές και φόρμες·</li>
            <li>• ανεξάρτητη σύνδεση TRAINER για πρόσβαση σε δεδομένα, αναφορές και φόρμες·</li>
            <li>• εργαλεία για ανάλυση δεδομένων εκτός σύνδεσης και δημιουργία αναφορών· και</li>
            <li>• πολλές λειτουργίες επεξεργασίας αναφορών δεδομένων.</li>
          </ul>
        </div>
      </div>
    </div>
  ),

  'system-options': (
    <div className="space-y-6 text-gray-700 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Επιλογές CapnoSystem</h2>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Βασικές διαμορφώσεις</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ Basic</p>
            <p className="text-sm">
              για όποιον ενδιαφέρεται για τη δική του αναπνοή — αναπνευστική
              αυτοσυνειδητοποίηση, αυτοδιερεύνηση και αυτορρύθμιση
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">CapnoGO™ E-sport</p>
            <p className="text-sm">
              για επαγγελματίες και σοβαρούς gamers — βελτίωση της απόδοσης: σωματικά,
              γνωστικά και συναισθηματικά
            </p>
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-black text-sm uppercase tracking-wide mb-3">Προτεινόμενα CapnoSystem</h4>
        <div className="space-y-3">
          <div>
            <p className="font-semibold italic text-gray-900">Σύστημα CapnoGO™ Advanced</p>
            <p className="text-sm">για ανεξάρτητους επαγγελματίες που προσφέρουν υπηρεσίες εκμάθησης αναπνοής στους πελάτες τους</p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Σύστημα CapnoGO™ Professional</p>
            <p className="text-sm">
              για επιχειρήσεις που προσφέρουν υπηρεσίες εκμάθησης αναπνοής, ενώ διαχειρίζονται
              ανθρώπους, δραστηριότητες και τεχνολογία
            </p>
          </div>
          <div>
            <p className="font-semibold italic text-gray-900">Σύστημα CapnoGO™ Group (2 έως 6 όργανα)</p>
            <p className="text-sm">
              για ταυτόχρονη παρατήρηση της φυσιολογίας αναπνοής πολλαπλών παικτών κατά τη
              διάρκεια ομαδικής αλληλεπίδρασης
            </p>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-900 border-t border-gray-100 pt-4">
        <strong>Σημείωση:</strong> Μπορείτε να προσθέσετε Ενότητες σε οποιοδήποτε από αυτά τα
        συστήματα ανά πάσα στιγμή, π.χ. την Ενότητα μυών (EMG).
      </p>
    </div>
  ),

  'advanced-or-professional': (
    <div className="">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Advanced ή Professional</h2>
      <p className="text-gray-700 mb-6 max-w-3xl">
        Το CapnoSystem™ Professional είναι για επαγγελματίες, εκπαιδευτές και συμβούλους που
        προσφέρουν αναπνευστικές υπηρεσίες ως αναπόσπαστο μέρος της επιχείρησής τους, π.χ.
        συμβουλευτική απόδοσης. Εάν οποιοσδήποτε αριθμός από τα παρακάτω χαρακτηριστικά/
        λειτουργίες ισχύει για εσάς, συνιστούμε το CapnoSystem™ Professional.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          'Ένα ολοκληρωμένο σύστημα για τη διαχείριση αναπνευστικών υπηρεσιών ακούγεται ιδανικό για εμάς.',
          'Σχεδιάζουμε να χρησιμοποιήσουμε πολλαπλά όργανα στην επιχείρησή μας, π.χ. σε ένα γυμναστήριο.',
          'Περισσότεροι από έναν επαγγελματίες θα χρησιμοποιούν το CapnoGO™.',
          'Σχεδιάζουμε να συλλέγουμε δεδομένα στο πεδίο, όχι μόνο επιτόπου.',
          'Οι πελάτες θα χρειαστούν τη δική τους σύνδεση για να βλέπουν τα δεδομένα και τις αναφορές τους.',
          'Σχεδιάζουμε να ενοικιάζουμε όργανα CapnoGO™ σε πελάτες.',
          'Η προσαρμογή και η αυτόματη σύνθεση αναφορών δεδομένων είναι σημαντική για εμάς.',
          'Είναι σημαντικό για εμάς να μπορούμε να δημιουργούμε αναφορές δεδομένων εκτός σύνδεσης, όχι μόνο στο cloud.',
          'Ένα ενσωματωμένο Έντυπο Συνέντευξης για πελάτες και εκπαιδευτές θα ήταν χρήσιμο για εμάς.',
          'Χρησιμοποιούμε το CapnoGO™ για ερευνητικούς σκοπούς.',
          'Η πολυτροπική εργασία, δηλαδή EMG και HRV, είναι θεμελιώδης για την υπηρεσία μας.',
          'Η ομαδική εργασία με πολλαπλούς πελάτες και όργανα ταιριάζει στο μοντέλο υπηρεσιών μας.',
        ].map((item) => (
          <div key={item} className="flex items-start">
            <span className="text-black font-bold mr-3">→</span>
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  instruments: (
    <div className="bg-white">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Πολλαπλά όργανα</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        Οι ενότητες εφαρμογής είναι εξαρτήματα συγκεκριμένων οργάνων. Κατά την αγορά, ανατίθενται
        σε συγκεκριμένα CapnoHeadsets™. Κάθε όργανο απαιτεί τη δική του διαμόρφωση ενοτήτων.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong className="italic">Εάν αποφασίσετε να αγοράσετε πρόσθετα όργανα</strong>,
        μπορείτε να επιλέξετε να ρυθμίσετε <strong>ΑΝΕΞΑΡΤΗΤΟΥΣ</strong> λογαριασμούς για
        καθένα από αυτά <strong>Ή</strong> να τα συμπεριλάβετε στον <strong>ΙΔΙΟ</strong>{' '}
        λογαριασμό. Εάν βρίσκονται στον ίδιο λογαριασμό, τα δεδομένα όλων διαχειρίζονται μαζί
        με τα ίδια διαπιστευτήρια σύνδεσης. Για να διαμορφώσετε πολλαπλά συστήματα στον ίδιο
        λογαριασμό, διαμορφώστε κάθε όργανο CapnoGO με τουλάχιστον αυτές τις τρεις ενότητες:{' '}
        <strong className="italic">Προηγμένα χαρακτηριστικά, Clients και Management.</strong>
      </p>
      <p className="text-gray-700 leading-relaxed">
        Εάν προσθέσετε την ενότητα HRV σε ένα σύστημα CapnoGO, αλλά όχι σε ένα άλλο, η εργασία
        HRV θα είναι δυνατή μόνο όταν χρησιμοποιείται εκείνο το όργανο. Για παράδειγμα, η
        σύνδεση δύο οργάνων CapnoGO™ που έχουν διαμορφωθεί ως συστήματα Advanced απαιτεί την
        αγορά δύο ενοτήτων Management, μία για κάθε σύστημα Advanced.
      </p>
    </div>
  ),

  products: (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Προϊόντα</h2>

      <p className="text-gray-900">
        <span className="italic">CapnoGO™ Basic:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>
      <p className="text-gray-900">
        <span className="italic">CapnoGO™ E-sport:</span>{' '}
        <strong className="text-black">995,00 $</strong>
      </p>

      <p className="font-bold italic mt-6">Προτεινόμενα προδιαμορφωμένα CapnoSystem™:</p>
      <p>Η αγορά ενός System περιλαμβάνει δωρεάν την Ενότητα προηγμένων χαρακτηριστικών.</p>

      <div className="mt-6 space-y-0.5">
        <p>
          <span className="italic">CapnoGO™</span> Σύστημα Advanced:{' '}
          <strong className="text-black">1.745,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Σύστημα Professional:{' '}
          <strong className="text-black">2.495,00 $</strong>
        </p>
        <p>
          <span className="italic">CapnoGO™</span> Σύστημα Group (2 έως 6 όργανα):{' '}
          <strong className="text-black">1.745 $ το καθένα</strong>
        </p>
      </div>

      <div className="mt-6 space-y-0.5">
        <p className="text-gray-900">
          <span>Μεμονωμένες Ενότητες:</span>{' '}
          <strong className="text-black">250,00 $ η καθεμία</strong>
        </p>
        <p>
          CapnoSensors: <strong className="text-black">295,00 $</strong> για πακέτο πέντε
        </p>
      </div>

      <div className="mt-6">
        <p>
          Εκτεταμένη εγγύηση: <strong className="text-black">145,00 $</strong>
        </p>
        <p>Πρέπει να αγοραστεί μαζί με το CapnoGO™</p>
        <p>Δύο χρόνια, τυχαία βλάβη</p>
        <p>Δεν περιλαμβάνει τον CapnoSensor™ μίας χρήσης</p>
      </div>
    </div>
  ),

  'annual-subscriptions': (
    <div className="text-gray-900 leading-relaxed">
      <h2 className="text-3xl font-bold text-black mb-6 text-center">Ετήσιες συνδρομές</h2>

      <p className="font-bold">
        Συνδρομή λογισμικού και cloud: <strong className="text-black">60,00 $</strong>
      </p>
      <p className="italic mt-4">Περιλαμβάνει τις παρακάτω υπηρεσίες:</p>
      <p>Υποστήριξη ΤΝ</p>
      <p>Ενημερώσεις λογισμικού</p>
      <p>Αναθεωρήσεις λογισμικού</p>
      <p>Λογαριασμός βάσης δεδομένων cloud</p>

      <p className="font-bold mt-6">
        Live Tech Support: <strong className="text-black">195,00 $</strong>
      </p>
      <p className="mt-2">Ζωντανή υποστήριξη λογισμικού και εφαρμογής κατόπιν προγραμματισμού</p>
      <p>Περιλαμβάνει τέσσερα ραντεβού</p>
      <p>Αυτή η υπηρεσία ΔΕΝ περιλαμβάνει αναπνευστική συμβουλευτική.</p>
    </div>
  ),

  'system-detail': {
    price: 'Τιμή',
    includes: 'Περιλαμβάνει',
  },

  'products-label': 'Προϊόντα',
  'annual-subscriptions-label': 'Ετήσιες συνδρομές',
}

export default el
