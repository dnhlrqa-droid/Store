
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
  faClock,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faTwitter,
  faInstagram,
} from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';

type ContactInfo = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

function ContactPage() {
  const [formData, setFormData] = useState<ContactInfo>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (e.g., send to API)
    console.log('Form submitted', formData);
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
            <Link to="/">
                <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition duration-300 mb-4 cursor-pointer">
                الصفحة الرئيسية
                </button>
            </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            هل لديك سؤال أو تحتاج مساعدة؟ نحن هنا للمساعدة، تواصل معنا في أي وقت.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">تواصل معنا</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">موقعنا</h3>
                  <p className="text-gray-600">123 شارع أطلس، جناح 100<br />سان فرانسيسكو، كاليفورنيا 94105</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FontAwesomeIcon icon={faPhoneAlt} className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">الهاتف</h3>
                  <p className="text-gray-600">+1 (800) 123-4567</p>
                  <p className="text-sm text-gray-500">الاثنين-الجمعة: 9ص - 6م بتوقيت المحيط الهادئ</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FontAwesomeIcon icon={faEnvelope} className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">البريد الإلكتروني</h3>
                  <p className="text-gray-600">support@atlas.com</p>
                  <p className="text-gray-600">orders@atlas.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-indigo-100 p-3 rounded-full">
                  <FontAwesomeIcon icon={faClock} className="text-indigo-600 text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">ساعات العمل</h3>
                  <p className="text-gray-600">الاثنين - الجمعة: 9ص - 6م</p>
                  <p className="text-gray-600">السبت: 10ص - 4م</p>
                  <p className="text-gray-600">الأحد: مغلق</p>
                </div>
              </div>
            </div>


{/* Social Media Links */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">تابعنا</h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-indigo-100 hover:bg-indigo-200 text-indigo-600 p-3 rounded-full transition"
                  aria-label="فيسبوك"
                >
                  <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a
                  href="#"
                  className="bg-indigo-100 hover:bg-indigo-200 text-indigo-600 p-3 rounded-full transition"
                  aria-label="تويتر"
                >
                  <FontAwesomeIcon icon={faTwitter} />
                </a>
                <a
                  href="#"
                  className="bg-indigo-100 hover:bg-indigo-200 text-indigo-600 p-3 rounded-full transition"
                  aria-label="إنستغرام"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">أرسل رسالة</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  الاسم الكامل *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  البريد الإلكتروني *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  الموضوع *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="كيف يمكننا مساعدتك؟"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  الرسالة *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"

                  placeholder="اكتب رسالتك هنا..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md"
              >
                أرسل الرسالة
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-8 px-4 max-w-6xl mx-auto">
          <div className="bg-gray-200 rounded-xl h-80 flex items-center justify-center text-gray-500">
          <span className="text-lg">خريطة تفاعلية (تكامل خرائط Google)</span>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">الأسئلة المتكررة</h2>
          <p className="text-gray-600 mb-8">
            اعثر على إجابات سريعة للأسئلة الشائعة في قسم الأسئلة المتكررة.
          </p>
          <a
            href="#"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-full transition shadow-md"
          >
            زيارة الأسئلة المتكررة
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;